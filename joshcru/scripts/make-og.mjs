// Builds public/og.png: the 1200x630 card that LinkedIn, Slack, Messages and X show
// when someone shares a link to the site.
// Usage: npm run og   (from the joshcru/ folder). Re-run when the text or images change.
//
// Text is drawn as shapes from the site's own fonts, so the card looks the same
// whatever fonts the machine running this has installed.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import sharp from 'sharp';

const project = join(fileURLToPath(import.meta.url), '../..');

// --no-images: draw only the text and shapes (for checking the layout).
// --out <file>: write somewhere other than public/og.png.
const args = process.argv.slice(2);
const withImages = !args.includes('--no-images');
const outIndex = args.indexOf('--out');
const outFile = outIndex >= 0 ? args[outIndex + 1] : join(project, 'public/og.png');

// ---- Edit the card here ----
const NAME = 'Joshua Cruzado';
const ROLE = 'Software developer at Transport for NSW, building the Opal Travel app.';
const URL = 'joshcru.com';
const LOGO = join(project, 'src/JoshCru.jpg');
const PHOTO = join(project, 'src/image.png');

// Site colours
const BG = '#fbfbfa';
const TEXT = '#1a1a1a';
const MUTED = '#6b6b6b';
const LINE = '#e7e7e4';
const ACCENT = '#921616';

const W = 1200;
const H = 630;
const PAD = 80;

const loadFont = (file) => {
  const buf = readFileSync(join(project, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const serif = loadFont('@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff');
const sans = loadFont('@fontsource/inter/files/inter-latin-400-normal.woff');
const sansMedium = loadFont('@fontsource/inter/files/inter-latin-500-normal.woff');

const text = (font, str, x, y, size, fill) =>
  `<path d="${font.getPath(str, x, y, size).toPathData(1)}" fill="${fill}"/>`;

// Split text into lines no wider than maxWidth.
const wrap = (font, str, size, maxWidth) => {
  const lines = [];
  let line = '';
  for (const word of str.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && font.getAdvanceWidth(next, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
};

// Layout: photo on the left (as on the site), text to its right.
const PHOTO_SIZE = 300;
const photoX = PAD;
const photoY = (H - PHOTO_SIZE) / 2;
const textX = photoX + PHOTO_SIZE + 72;
const textWidth = W - textX - PAD;

const LOGO_SIZE = 64;
const logoX = W - PAD - LOGO_SIZE;
const logoY = PAD - 16;

const roleLines = wrap(sans, ROLE, 32, textWidth);
const nameSize = 84;
// Vertically centre the text block against the photo.
const blockHeight = nameSize + 28 + roleLines.length * 46 + 56;
let y = (H - blockHeight) / 2 + nameSize * 0.8;

const parts = [];
parts.push(text(serif, NAME, textX, y, nameSize, TEXT));
y += 64;
for (const line of roleLines) {
  parts.push(text(sans, line, textX, y, 32, MUTED));
  y += 46;
}
y += 30;
parts.push(`<rect x="${textX}" y="${y - 12}" width="40" height="3" rx="1.5" fill="${ACCENT}"/>`);
parts.push(text(sansMedium, URL, textX + 56, y, 26, TEXT));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="${ACCENT}"/>
  <circle cx="${photoX + PHOTO_SIZE / 2}" cy="${photoY + PHOTO_SIZE / 2}" r="${PHOTO_SIZE / 2 + 7}" fill="none" stroke="${LINE}" stroke-width="2"/>
  ${parts.join('\n  ')}
</svg>`;

// Round or circular crop of an image file.
const masked = async (file, size, radius) => {
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`
  );
  return sharp(file)
    .rotate()
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
};

const layers = [];
if (withImages && existsSync(PHOTO)) {
  layers.push({ input: await masked(PHOTO, PHOTO_SIZE, PHOTO_SIZE / 2), left: photoX, top: Math.round(photoY) });
}
if (withImages && existsSync(LOGO)) {
  layers.push({ input: await masked(LOGO, LOGO_SIZE, 14), left: logoX, top: logoY });
}

const card = await sharp(Buffer.from(svg)).composite(layers).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(outFile, card);
console.log(`Wrote ${outFile} (${Math.round(card.length / 1024)} KB, ${W}x${H})`);
console.log(`Role text wrapped onto ${roleLines.length} line(s); text column is ${Math.round(textWidth)}px wide.`);
console.log(`Name is ${Math.round(serif.getAdvanceWidth(NAME, nameSize))}px wide.`);
