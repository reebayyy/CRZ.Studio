import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { pipeline } from 'node:stream/promises';
import { appRouterVary, imageKey, snapshot } from './site.mjs';

const manifest = JSON.parse(await readFile(new URL('manifest.json', snapshot), 'utf8'));
const intake = new URL('../data/', import.meta.url);
const port = Number(process.env.PORT ?? 3000);
const maxRequestBytes = 25 * 1024 * 1024;
const redirects = new Map([['/about', '/studio'], ['/projects', '/work']]);
const submissionRoutes = new Set(['/api/contact', '/api/contact/call']);

function redirectPath(pathname) {
  if (redirects.has(pathname)) return redirects.get(pathname);
  if (pathname !== '/' && pathname.endsWith('/')) return pathname.slice(0, -1);
  if (pathname.startsWith('/project/')) return `/work/${pathname.slice('/project/'.length)}`;
}

function reply(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function findPage(request, pathname) {
  const page = manifest.pages[pathname];
  if (page) {
    if (request.headers.rsc !== '1') return page.html;
    const segment = request.headers['next-router-segment-prefetch'];
    const key = segment ?? (request.headers['next-router-prefetch'] ? '_prefetch' : '_full');
    return page.flights[key] ?? page.flights._full;
  }

  const segmentPath = /^(.*)\.segments(\/.*)\.segment\.rsc$/.exec(pathname);
  if (segmentPath) {
    const [, base, segment] = segmentPath;
    return manifest.pages[base === '/index' ? '/' : base]?.flights[segment];
  }

  if (pathname.endsWith('.rsc')) {
    const base = pathname.slice(0, -'.rsc'.length);
    return manifest.pages[base === '/index' ? '/' : base]?.flights._full;
  }
}

function findAsset(url) {
  if (url.pathname !== '/_next/image') return manifest.assets[url.pathname];
  const image = manifest.images[imageKey(url)];
  if (image) return image;
  const original = url.searchParams.get('url');
  if (original?.startsWith('/') && !original.startsWith('//')) {
    return manifest.assets[new URL(original, 'http://localhost').pathname];
  }
}

function byteRange(value, length) {
  if (value === undefined) return undefined;
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(length - 1, Number(match[2])) : length - 1;
  return start <= end ? { start, end } : null;
}

async function sendFile(request, response, entry, status, page) {
  const headers = {
    'Accept-Ranges': 'bytes',
    'Cache-Control': page ? 'no-cache' : 'public, max-age=86400',
    'Content-Type': entry.type ?? 'application/octet-stream',
    ...entry.headers,
  };
  if (page) headers.vary ??= appRouterVary;

  const range = status === 200 ? byteRange(request.headers.range, entry.bytes) : undefined;
  if (range === null) {
    response.writeHead(416, { ...headers, 'Content-Range': `bytes */${entry.bytes}` });
    return response.end();
  }
  if (range) {
    status = 206;
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${entry.bytes}`;
  }
  headers['Content-Length'] = range ? range.end - range.start + 1 : entry.bytes;
  response.writeHead(status, headers);
  if (request.method === 'HEAD') return response.end();
  await pipeline(createReadStream(new URL(entry.file, snapshot), range), response);
}

async function readBody(request) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > maxRequestBytes) {
      request.resume();
      throw Object.assign(new Error('Request body exceeds the upload limit'), { status: 413 });
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function formFields(body, contentType, call) {
  const input = new Response(body, { headers: { 'Content-Type': contentType ?? '' } });
  if (call) {
    const details = await input.json();
    return Object.fromEntries(['name', 'email', 'purpose', 'day', 'time'].map((name) => [name, details?.[name]]));
  }
  const form = await input.formData();
  const details = Object.fromEntries([
    'purpose', 'name', 'email', 'phone', 'dial', 'company', 'website', 'reach', 'message', 'budget', 'timeline', 'nickname',
  ].map((name) => [name, form.get(name)]));
  details.services = form.getAll('services');
  const attachment = form.get('file');
  if (attachment instanceof File && attachment.size > 0) {
    details.attachment = {
      name: attachment.name,
      type: attachment.type,
      base64: Buffer.from(await attachment.arrayBuffer()).toString('base64'),
    };
  }
  return details;
}

async function receiveSubmission(request, response, pathname) {
  const origin = request.headers.origin;
  if (origin && origin !== `http://${request.headers.host}`) return reply(response, 403, { ok: false });

  const call = pathname === '/api/contact/call';
  let details;
  try {
    const body = await readBody(request);
    details = await formFields(body, request.headers['content-type'], call);
  } catch (error) {
    return reply(response, error.status ?? 400, { ok: false });
  }

  const fields = {};
  if (typeof details.name !== 'string' || !details.name.trim()) fields.name = 'Enter your name.';
  if (typeof details.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
    fields.email = 'Enter a valid email address.';
  }
  if (call && (!details.day || !details.time)) fields.time = 'Select a day and time.';
  if (Object.keys(fields).length) return reply(response, 422, { fields });
  if (details.nickname) return reply(response, 200, { ok: true });
  delete details.nickname;

  await mkdir(intake, { recursive: true });
  const id = randomUUID();
  const record = { id, type: call ? 'call' : 'contact', receivedAt: new Date().toISOString(), details };
  await writeFile(new URL(`${id}.json`, intake), JSON.stringify(record, null, 2), { flag: 'wx' });
  return reply(response, 200, { ok: true });
}

async function handle(request, response, allowLocalIntake) {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'POST' && submissionRoutes.has(url.pathname)) {
    if (!allowLocalIntake) return reply(response, 503, { error: 'Submission storage is unavailable' });
    return receiveSubmission(request, response, url.pathname);
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', submissionRoutes.has(url.pathname) ? 'POST' : 'GET, HEAD');
    return reply(response, 405, { error: 'Method not allowed' });
  }

  const redirect = redirectPath(url.pathname);
  if (redirect) {
    response.writeHead(308, { Location: redirect + url.search });
    return response.end();
  }
  const page = findPage(request, url.pathname);
  if (page) return sendFile(request, response, page, url.pathname === '/404' ? 404 : 200, true);

  const asset = findAsset(url);
  if (asset) return sendFile(request, response, asset, 200, false);

  if (request.headers.rsc === '1' || url.pathname.startsWith('/_next/') || url.pathname.startsWith('/api/')) {
    return reply(response, 404, { error: 'Not found' });
  }
  return sendFile(request, response, manifest.pages['/404'].html, 404, true);
}

export function handleRequest(request, response, { allowLocalIntake = false } = {}) {
  return handle(request, response, allowLocalIntake).catch((error) => {
    if (error.code === 'ERR_STREAM_PREMATURE_CLOSE') return;
    console.error(error);
    if (response.headersSent) response.destroy();
    else reply(response, 500, { error: 'Server error' });
  });
}

if (import.meta.main) {
  const server = createServer((request, response) => {
    handleRequest(request, response, { allowLocalIntake: true });
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`CRZ Studio is running at http://127.0.0.1:${server.address().port}/`);
  });
}
