import { stat } from 'node:fs';
export function rozmiar(sciezka) {
  return new Promise((resolve, reject) => {
    stat(sciezka, (err, info) => {
      if (err) reject(err);
      else resolve(info.size);
    });
  });
}
