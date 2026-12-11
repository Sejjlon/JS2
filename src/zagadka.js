console.log('A');

setTimeout(() => {
  console.log('B');
  Promise.resolve().then(() => console.log('C'));
}, 0);

setTimeout(() => console.log('D'), 0);

Promise.resolve()
  .then(() => console.log('E'))
  .then(() => console.log('F'));

queueMicrotask(() => console.log('G'));

(async () => {
  console.log('H');
  await null;
  console.log('I');
})();

console.log('J');
