// Builds the site's favicons and app icons from src/JoshCru.jpg.
// Usage: npm run favicon   (from the joshcru/ folder). Writes into public/.
//
// The image is cropped to a centred square. Browser-tab sizes get rounded corners;
// phone home-screen icons stay square because iOS and Android round them themselves.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const project = join(fileURLToPath(import.meta.url), '../..');
const source = join(project, 'src/JoshCru.jpg');
const pub = join(project, 'public');

// Corner radius as a fraction of the icon's width (matches a modern app-icon look).
const CORNER = 0.22;

const square = (size) =>
  sharp(source).rotate().resize(size, size, { fit: 'cover', position: 'centre' });

const rounded = async (size) => {
  const r = Math.round(size * CORNER);
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`
  );
  return square(size)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
};

const plain = (size) => square(size).png({ compressionLevel: 9 }).toBuffer();

// .ico holding 16, 32 and 48px PNGs (the format allows PNG data inside).
const writeIco = (path, sizes, images) => {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i], e); // width
    header.writeUInt8(sizes[i], e + 1); // height
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  writeFileSync(path, Buffer.concat([header, ...images]));
};

const icoSizes = [16, 32, 48];
writeIco(join(pub, 'favicon.ico'), icoSizes, await Promise.all(icoSizes.map(rounded)));
writeFileSync(join(pub, 'favicon.png'), await rounded(32));
writeFileSync(join(pub, 'apple-touch-icon.png'), await plain(180));
writeFileSync(join(pub, 'logo192.png'), await plain(192));
writeFileSync(join(pub, 'logo512.png'), await plain(512));

console.log('Wrote favicon.ico, favicon.png, apple-touch-icon.png, logo192.png, logo512.png');
