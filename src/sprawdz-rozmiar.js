import { rozmiar } from './pliki.js';

console.log(`package.json: ${await rozmiar('package.json')} B`);

try {
  await rozmiar('nie-ma-takiego-pliku.txt');
} catch (err) {
  console.log(`Błąd: ${err.code}`);
}
