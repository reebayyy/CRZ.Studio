import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { digest, imageKey, sameSite, snapshot, source } from './site.mjs';

const { values } = parseArgs({ options: { network: { type: 'string' } } });
const network = values.network ? JSON.parse(await readFile(values.network, 'utf8')) : { resources: [] };
const manifest = { source, capturedAt: new Date().toISOString(), pages: {}, assets: {}, images: {} };
const imageAccept = 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8';
const assetQueue = new Map();
const written = new Set();
const failures = [];
const publicFile = /\.(?:avif|css|gif|glb|gltf|ico|jpe?g|js|json|ktx2|mp[34]|ogg|otf|pdf|png|svg|ttf|wasm|wav|webm|webp|woff2?)$/i;

await mkdir(snapshot, { recursive: true });

async function get(path, headers = {}) {
  const url = new URL(path, source);
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(35_000) });
      if (attempt < 2 && [429, 500, 502, 503, 504].includes(response.status)) {
        await response.body?.cancel();
        await new Promise((resolve) => setTimeout(resolve, (attempt + 1) * 650));
        continue;
      }
      return response;
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
}

async function save(response, { status = 200, file } = {}) {
  if (response.status !== status) {
    await response.body?.cancel();
    throw new Error(`HTTP ${response.status} for ${response.url}`);
  }
  if (!sameSite(new URL(response.url))) {
    await response.body?.cancel();
    throw new Error(`Unexpected asset origin ${response.url}`);
  }
  const body = Buffer.from(await response.arrayBuffer());
  const type = response.headers.get('content-type');
  const hash = digest(body);
  if (!file) {
    const format = type?.split(/[;/]/)[1] ?? 'bin';
    const extension = { jpeg: 'jpg', 'svg+xml': 'svg', 'x-icon': 'ico' }[format] ?? format;
    file = `images/${hash}.${extension}`;
  }
  if (!written.has(file)) {
    written.add(file);
    const target = new URL(file, snapshot);
    await mkdir(new URL('./', target), { recursive: true });
    await writeFile(target, body);
  }
  const headers = {};
  for (const name of [
    'vary', 'x-nextjs-deployment-id', 'x-nextjs-stale-time', 'x-nextjs-prerender', 'x-nextjs-postponed',
    'x-nextjs-rewritten-path', 'x-nextjs-rewritten-query',
  ]) {
    if (response.headers.has(name)) headers[name] = response.headers.get(name);
  }
  return {
    body,
    entry: { file, hash, bytes: body.length, type, headers },
  };
}

function enqueue(path, base = source) {
  const decoded = path.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
  const url = new URL(decoded, base);
  if (!sameSite(url)) return;
  const image = url.pathname === '/_next/image';
  const original = url.searchParams.get('url');
  if (image && (!original || !/^\d+$/.test(url.searchParams.get('w')) || !/^\d+$/.test(url.searchParams.get('q')))) return;
  if (!image && url.pathname.startsWith('/_next/static/') && !publicFile.test(url.pathname)) return;
  if (url.pathname.startsWith('/api/media/file/') && !publicFile.test(url.pathname)) return;
  const key = image ? imageKey(url) : url.pathname;
  if (assetQueue.has(key)) return;
  url.hash = '';
  assetQueue.set(key, url);
  if (image) enqueue(original, url.origin);
}

function discover(body, base) {
  const decoded = body.toString('utf8').replace(/\\+\//g, '/').replaceAll('\\u0026', '&');
  for (const match of decoded.matchAll(/\/(?:_next\/image\?[^\s"'<>\\),]+|_next\/static\/[\w.%~/-]+|api\/media\/file\/[^\s"'<>\\),?#]+)/g)) {
    enqueue(match[0], base);
  }
  for (const match of decoded.matchAll(/(?:^|["'`])((?:static\/immutable\/)[\w.%~/-]+\.(?:js|css|woff2?|png|webp|wasm))(?:["'`]|$)/gm)) {
    enqueue(`/_next/${match[1]}`, base);
  }
  for (const match of decoded.matchAll(/url\(\s*["']?([^"')\s]+)|(?:src|poster|href)=["'](\/(?!\/)[^"'#?]+)/gi)) {
    const candidate = match[1] ?? match[2];
    if (publicFile.test(candidate)) enqueue(candidate, base);
  }
}

async function collect(items, concurrency, operation) {
  const queue = items.entries();
  await Promise.all(Array.from({ length: concurrency }, async () => {
    for (const [, item] of queue) {
      try {
        await operation(item);
      } catch (error) {
        failures.push({ item, error: error.message });
      }
    }
  }));
}

const sitemap = await save(await get('/sitemap.xml'), { file: 'assets/sitemap.xml' });
manifest.assets['/sitemap.xml'] = sitemap.entry;
const xml = sitemap.body.toString('utf8');
const routes = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname))];
for (const match of xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) enqueue(match[1]);
for (const path of ['/apple-icon.png', '/favicon.ico', '/llms.txt', '/og', '/robots.txt']) enqueue(path);

const flights = new Map(routes.map((path) => [path, new Map([['_full', {}], ['/_tree', { segment: '/_tree', prefetch: '1' }]])]));
const frontend = '/!KGZyb250ZW5kKQ';
const site = `${frontend}/!KHNpdGUp`;
const caseStudies = `${frontend}/!KGNhc2Up/work/$d$slug`;
for (const [path, responses] of flights) {
  if (path === '/contact') {
    const stateTree = encodeURIComponent(JSON.stringify(['', {}, null, 'metadata-only']));
    responses.set('_prefetch', { prefetch: '1', stateTree });
    continue;
  }
  const leaf = path.startsWith('/work/') ? caseStudies : `${site}${path === '/' ? '' : path}`;
  for (const segment of [frontend, `${leaf}/__PAGE__`]) {
    responses.set(segment, { segment, prefetch: '1' });
  }
}
for (const request of network.resources) {
  const url = new URL(request.url);
  if (!sameSite(url) || request.method !== 'GET' || request.status !== 200) continue;
  if (request.rsc && flights.has(url.pathname)) {
    const key = request.segment ?? (request.prefetch ? '_prefetch' : '_full');
    if (key !== '_full') flights.get(url.pathname).set(key, request);
  } else if (url.pathname.startsWith('/_next/') || url.pathname.startsWith('/api/media/file/') || publicFile.test(url.pathname)) {
    enqueue(url.href);
  }
}

await collect([...routes, '/404'], 6, async (route) => {
  const folder = route === '/' ? 'pages' : `pages${route}`;
  const { body, entry } = await save(await get(route), {
    status: route === '/404' ? 404 : 200,
    file: `${folder}/index.html`,
  });
  discover(body, new URL(route, source));
  manifest.pages[route] = { html: entry, flights: {} };
});

const flightJobs = [];
for (const [route, responses] of flights) {
  if (!manifest.pages[route]) continue;
  for (const [key, request] of responses) flightJobs.push({ route, key, request });
}
await collect(flightJobs, 10, async ({ route, key, request }) => {
  const headers = { RSC: '1' };
  if (request.segment) headers['Next-Router-Segment-Prefetch'] = request.segment;
  if (request.prefetch) headers['Next-Router-Prefetch'] = request.prefetch;
  if (request.stateTree) headers['Next-Router-State-Tree'] = request.stateTree;
  const path = request.url ?? route;
  const folder = route === '/' ? 'pages' : `pages${route}`;
  const name = key.startsWith('/') ? `segments${key}` : key;
  const { body, entry } = await save(await get(path, headers), { file: `${folder}/${name}.rsc` });
  if (!entry.type?.startsWith('text/x-component')) throw new Error(`Expected Flight data for ${route} (${key})`);
  discover(body, new URL(route, source));
  manifest.pages[route].flights[key] = entry;
});
console.log(`Captured ${Object.keys(manifest.pages).length} HTML responses and ${flightJobs.length} Flight responses`);

const visited = new Set();
while (assetQueue.size > visited.size) {
  const jobs = [...assetQueue].filter(([key]) => !visited.has(key));
  for (const [key] of jobs) visited.add(key);
  console.log(`Capturing ${jobs.length} assets (${visited.size} discovered)`);
  await collect(jobs, 14, async ([key, url]) => {
    const image = url.pathname === '/_next/image';
    const { body, entry } = await save(await get(url, image ? { Accept: imageAccept } : {}), {
      file: image ? undefined : `assets${url.pathname}`,
    });
    if (entry.type?.startsWith('text/html')) throw new Error(`Expected an asset at ${url}`);
    const target = image ? manifest.images : manifest.assets;
    target[key] = entry;
    if (/\.(?:css|js)$/i.test(url.pathname)) discover(body, url);
  });
}

const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
manifest.pages = sorted(manifest.pages);
manifest.assets = sorted(manifest.assets);
manifest.images = sorted(manifest.images);
manifest.failures = failures;
await writeFile(new URL('manifest.json', snapshot), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Saved ${Object.keys(manifest.assets).length} assets and ${Object.keys(manifest.images).length} optimized images`);
if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exitCode = 1;
}
