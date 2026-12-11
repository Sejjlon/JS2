import { createWriteStream } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { once } from 'node:events';

const LICZBA_LINII = 1_000_000;
// powtórzenia w tablicach zwiększają częstość danej wartości
const SCIEZKI = ['/', '/', '/', '/produkty', '/produkty', '/koszyk',
  '/api/produkty', '/api/produkty', '/logowanie', '/kontakt'];
const KODY = [200, 200, 200, 200, 200, 200, 200, 304, 404, 500];

let ziarno = 2026;
function losowa(n) {
  ziarno = (ziarno * 16807) % 2147483647;
  return ziarno % n;
}

await mkdir('dane', { recursive: true });
const plik = createWriteStream('dane/access.log');

for (let i = 0; i < LICZBA_LINII; i++) {
  const ip = `192.168.${losowa(4)}.${losowa(250) + 1}`;
  const czas = new Date(i * 80).toISOString().slice(11, 19);
  const sciezka = SCIEZKI[losowa(SCIEZKI.length)];
  const kod = KODY[losowa(KODY.length)];
  const bajty = losowa(50_000);
  const linia = `${ip} - - [21/Nov/2026:${czas} +0000] `
    + `"GET ${sciezka} HTTP/1.1" ${kod} ${bajty}\n`;

  if (!plik.write(linia)) {
    await once(plik, 'drain');
  }
}

plik.end();
await once(plik, 'finish');
console.log(`Zapisano ${LICZBA_LINII} linii do dane/access.log`);
