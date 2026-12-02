import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
await mkdir('src/assets/images', { recursive: true });
for (const file of await readdir('originals')) {
  const name = path.parse(file).name;
  const wide = name.startsWith('hero-') || name === 'texture';
  for (const width of wide ? [640, 1260, 1920] : [320, 640]) {
    for (const format of ['avif', 'webp', 'jpg']) {
      await sharp(path.join('originals', file))
        .resize({ width })
        .toFormat(format === 'jpg' ? 'jpeg' : format, { quality: 75 })
        .toFile(`src/assets/images/${name}-${width}.${format}`);
    }
  }
}
