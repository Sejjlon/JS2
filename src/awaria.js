// Zadanie 2.1 – wyjątek rzucony w callbacku setTimeout
try {
  setTimeout(() => { throw new Error('awaria'); }, 0);
} catch (err) {
  console.log('złapane');
}
console.log('koniec bloku try...catch');
