import { readFile } from 'node:fs/promises';

const start = performance.now();

const tekst = await readFile('dane/access.log', 'utf8');
const linie = tekst.split('\n');
if (linie.at(-1) === '') linie.pop(); // pusta linia po ostatnim \n

let liczba = 0;
const kody = new Map();

for (const linia of linie) {
  const pola = linia.split(' ');
  const kod = pola[8];
  kody.set(kod, (kody.get(kod) ?? 0) + 1);
  liczba++;
}

console.log(`Liczba żądań: ${liczba}`);
console.log(kody);
const mb = process.memoryUsage().rss / 1024 / 1024;
console.log(`Pamięć procesu: ${mb.toFixed(1)} MB`);
console.log(`Czas: ${Math.round(performance.now() - start)} ms`);
