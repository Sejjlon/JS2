const PACZKI = ['express', 'semver', 'chalk', 'lodash', 'react'];

async function najnowsza(nazwa) {
  const odp = await fetch(`https://registry.npmjs.org/${nazwa}/latest`);
  if (!odp.ok) {
    throw new Error(`${nazwa}: HTTP ${odp.status}`);
  }
  const dane = await odp.json();
  return dane.version;
}

let start = performance.now();
PACZKI.forEach(async (nazwa) => {
  console.log(nazwa, await najnowsza(nazwa));
});
console.log(`Kolejno: ${Math.round(performance.now() - start)} ms`);

start = performance.now();
const wersje = await Promise.all(PACZKI.map(najnowsza));
console.log(wersje);
console.log(`Równolegle: ${Math.round(performance.now() - start)} ms`);
