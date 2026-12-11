console.log('1. start');

setTimeout(() => console.log('2. setTimeout'), 0);

async function zadanie() {
  console.log('3. zadanie: początek');
  await null;
  console.log('4. zadanie: po await');
}
zadanie();

Promise.resolve().then(() => console.log('5. then'));

console.log('6. koniec');
