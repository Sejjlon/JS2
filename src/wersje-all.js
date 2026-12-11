// Zadanie 2.2 – Promise.all() z nieistniejącą paczką
const PACZKI = ['express', 'semver', 'chalk', 'lodash', 'react',
  'nie-ma-takiej-paczki-xyz'];

async function najnowsza(nazwa) {
  const odp = await fetch(`https://registry.npmjs.org/${nazwa}/latest`);
  if (!odp.ok) {
    throw new Error(`${nazwa}: HTTP ${odp.status}`);
  }
  const dane = await odp.json();
  return dane.version;
}

const start = performance.now();
const wersje = await Promise.all(PACZKI.map(najnowsza));
console.log(wersje);
console.log(`Równolegle: ${Math.round(performance.now() - start)} ms`);
