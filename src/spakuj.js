import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { rozmiar } from './pliki.js';

const ZRODLO = 'dane/access.log';
const CEL = 'dane/access.log.gz';

const start = performance.now();
await pipeline(
  createReadStream(ZRODLO),
  createGzip(),
  createWriteStream(CEL),
);

const przed = await rozmiar(ZRODLO);
const po = await rozmiar(CEL);
console.log(`Czas kompresji: ${Math.round(performance.now() - start)} ms`);
console.log(`${ZRODLO}: ${przed} B`);
console.log(`${CEL}: ${po} B`);
console.log(`Stopień kompresji: ${(przed / po).toFixed(2)} : 1`);
