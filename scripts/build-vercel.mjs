import { copyFile, mkdir } from 'node:fs/promises';
import { snapshot } from './site.mjs';

const publicDirectory = new URL('../public/', import.meta.url);
await mkdir(publicDirectory, { recursive: true });
await copyFile(new URL('assets/robots.txt', snapshot), new URL('robots.txt', publicDirectory));
