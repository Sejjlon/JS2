import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const start = performance.now();

const linie = createInterface({
  input: createReadStream('dane/access.log'),
  crlfDelay: Infinity,
});

let liczba = 0;
const kody = new Map();
const sciezki = new Map();
const adresy = new Set();
let bajty = 0;
let bledy = 0;

for await (const linia of linie) {
  const pola = linia.split(' ');
  const ip = pola[0];
  const sciezka = pola[6];
  const kod = pola[8];

  kody.set(kod, (kody.get(kod) ?? 0) + 1);
  sciezki.set(sciezka, (sciezki.get(sciezka) ?? 0) + 1);
  adresy.add(ip);
  bajty += Number(pola[9]);
  if (Number(kod) >= 400) bledy++;
  liczba++;
}

console.log(`Liczba żądań: ${liczba}`);
console.log(kody);

const top5 = [...sciezki].sort((a, b) => b[1] - a[1]).slice(0, 5);
console.log('Pięć najczęściej żądanych ścieżek:');
for (const [sciezka, ile] of top5) {
  console.log(`  ${sciezka} – ${ile}`);
}
console.log(`Liczba różnych adresów IP: ${adresy.size}`);
console.log(`Łączna liczba przesłanych bajtów: ${bajty}`);
console.log(`Odsetek odpowiedzi z kodem >= 400: ${(bledy / liczba * 100).toFixed(2)}%`);

const mb = process.memoryUsage().rss / 1024 / 1024;
console.log(`Pamięć procesu: ${mb.toFixed(1)} MB`);
console.log(`Czas: ${Math.round(performance.now() - start)} ms`);
