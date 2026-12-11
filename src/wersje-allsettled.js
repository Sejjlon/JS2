// Zadanie 2.2 – Promise.allSettled() i limit czasu żądania
// Użycie: node src/wersje-allsettled.js [limit_ms]   (domyślnie 2000)
const PACZKI = ['express', 'semver', 'chalk', 'lodash', 'react',
  'nie-ma-takiej-paczki-xyz'];
const LIMIT = Number(process.argv[2] ?? 2000);

async function najnowsza(nazwa) {
  const odp = await fetch(`https://registry.npmjs.org/${nazwa}/latest`, {
    signal: AbortSignal.timeout(LIMIT),
  });
  if (!odp.ok) {
    throw new Error(`${nazwa}: HTTP ${odp.status}`);
  }
  const dane = await odp.json();
  return dane.version;
}

console.log(`Limit czasu: ${LIMIT} ms`);
const start = performance.now();
const wyniki = await Promise.allSettled(PACZKI.map(najnowsza));

wyniki.forEach((wynik, i) => {
  const nazwa = PACZKI[i];
  if (wynik.status === 'fulfilled') {
    console.log(`${nazwa}: ${wynik.value}`);
  } else if (wynik.reason.name === 'TimeoutError') {
    console.log(`${nazwa}: przekroczono limit czasu`);
  } else {
    console.log(`${nazwa}: ${wynik.reason.message}`);
  }
});
console.log(`Równolegle: ${Math.round(performance.now() - start)} ms`);
