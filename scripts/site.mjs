import { createHash } from 'node:crypto';

export const source = 'https://www.crz.studio';
export const snapshot = new URL('../snapshot/', import.meta.url);
export const appRouterVary = 'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch';

export function digest(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function imageKey(url) {
  const { searchParams } = url;
  return JSON.stringify(['url', 'w', 'q'].map((name) => searchParams.get(name)));
}

export function sameSite(url) {
  return url.protocol === 'https:' && ['www.crz.studio', 'crz.studio'].includes(url.hostname);
}
