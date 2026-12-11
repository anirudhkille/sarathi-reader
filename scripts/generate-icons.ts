import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const iconSvg = await readFile(path.join(root, "app", "icon.svg"));
const maskableSvg = await readFile(path.join(root, "assets", "icon-maskable.svg"));

const png = (source: Buffer, size: number) =>
  sharp(source).resize(size, size, { fit: "cover" }).png().toBuffer();

async function writePng(source: Buffer, size: number, output: string) {
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(source).resize(size, size, { fit: "cover" }).png().toFile(output);
}

const faviconSizes = [16, 32, 48];
const faviconPngs = await Promise.all(faviconSizes.map((size) => png(iconSvg, size)));

function buildIco(images: { size: number; data: Buffer }[]) {
  const headerSize = 6;
  const entrySize = 16;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = headerSize + entrySize * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(entrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
}

await writeFile(
  path.join(root, "app", "favicon.ico"),
  buildIco(faviconSizes.map((size, index) => ({ size, data: faviconPngs[index] }))),
);

await writePng(iconSvg, 32, path.join(root, "app", "icon1.png"));
await writePng(iconSvg, 180, path.join(root, "app", "apple-icon.png"));

const standardSizes = [48, 72, 96, 144, 192, 256, 384, 512];
for (const size of standardSizes) {
  await writePng(iconSvg, size, path.join(root, "public", "icons", `icon-${size}.png`));
}

for (const size of [192, 512]) {
  await writePng(
    maskableSvg,
    size,
    path.join(root, "public", "icons", `icon-maskable-${size}.png`),
  );
}

process.stdout.write(
  `Generated favicon (${faviconSizes.join(", ")} px), app icons, Apple icon and PWA icons.\n`,
);
