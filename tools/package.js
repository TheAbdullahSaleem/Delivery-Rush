// Builds the folder and zip to upload to CrazyGames: npm run package
// Only the files the game needs are included, plus the CrazyGames SDK tag.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { deflateRawSync, crc32 } from 'node:zlib';

const root = resolve('.');
const target = join(root, 'publishing', 'crazygames', 'build');
const zipFile = join(root, 'publishing', 'crazygames', 'delivery-rush-3d.zip');
const SDK = '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>';

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
for (const item of ['css', 'dist', 'assets']) {
  cpSync(join(root, item), join(target, item), { recursive: true, filter: (src) => !src.endsWith('.map') });
}
const html = readFileSync(join(root, 'index.html'), 'utf8');
if (!html.includes('</head>')) throw new Error('index.html has no </head>');
writeFileSync(join(target, 'index.html'), html.replace('</head>', `  ${SDK}\n</head>`));

// ---- Minimal zip writer (forward-slash paths, as web hosts expect) -------
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const full = join(dir, name);
  return statSync(full).isDirectory() ? walk(full) : [full];
});
const files = walk(target);
const parts = [];
const central = [];
let offset = 0;
for (const file of files) {
  const name = Buffer.from(relative(target, file).replaceAll('\\', '/'));
  const data = readFileSync(file);
  const packed = deflateRawSync(data, { level: 9 });
  const meta = Buffer.alloc(26);
  meta.writeUInt16LE(20, 0); // version needed
  meta.writeUInt16LE(8, 4); // deflate
  meta.writeUInt32LE(0x00210000, 6); // fixed date, so rebuilds are reproducible
  meta.writeUInt32LE(crc32(data), 10);
  meta.writeUInt32LE(packed.length, 14);
  meta.writeUInt32LE(data.length, 18);
  meta.writeUInt16LE(name.length, 22);
  const local = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), meta, name, packed]);
  const entry = Buffer.alloc(46);
  entry.write('PK\x01\x02', 0, 'latin1');
  entry.writeUInt16LE(20, 4);
  meta.copy(entry, 6);
  entry.writeUInt32LE(offset, 42);
  central.push(Buffer.concat([entry, name]));
  parts.push(local);
  offset += local.length;
}
const directory = Buffer.concat(central);
const end = Buffer.alloc(22);
end.write('PK\x05\x06', 0, 'latin1');
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(directory.length, 12);
end.writeUInt32LE(offset, 16);
writeFileSync(zipFile, Buffer.concat([...parts, directory, end]));

const total = files.reduce((sum, f) => sum + statSync(f).size, 0);
console.log(`${files.length} files, ${(total / 1024).toFixed(0)} KB unpacked, ${(statSync(zipFile).size / 1024).toFixed(0)} KB zipped`);
if (total > 20e6 || files.length > 1500) throw new Error('Over the CrazyGames mobile limits');
