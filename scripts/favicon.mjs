import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const logo = await readFile("public/icon.svg");
const sizes = [16, 32, 48, 96, 192];
const images = await Promise.all(sizes.map(size =>
  sharp(logo, { density: 576 }).resize(size, size).ensureAlpha().png({ compressionLevel: 9 }).toBuffer()
));

// ICO stores a six-byte header, a 16-byte directory entry per size, then the PNGs.
const directory = Buffer.alloc(6 + 16 * sizes.length);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  directory[entry] = directory[entry + 1] = sizes[i];
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(image.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});

await writeFile("public/favicon.png", images.at(-1));
await writeFile("public/favicon.ico", Buffer.concat([directory, ...images]));
