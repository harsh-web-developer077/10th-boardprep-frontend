
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const dir = path.join(
  process.env.USERPROFILE,
  "Documents",
  "10th-boardprep-frontend"
);

const input = path.join(dir, "boardprep-logo.webp");

if (!fs.existsSync(input)) {
  console.error("ERROR: boardprep-logo.webp not found!");
  process.exit(1);
}

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([len, name, data, crc]);
}

function makePng(size) {
  const raw = Buffer.alloc(size * (size * 4 + 1));

  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;

    for (let x = 0; x < size; x++) {
      const p = row + 1 + x * 4;
      raw[p] = 20;
      raw[p + 1] = 35;
      raw[p + 2] = 60;
      raw[p + 3] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

// Dependency-free placeholder generation.
// Keeps the original image untouched.
const sizes = [16, 32, 48, 180, 192, 512];

for (const size of sizes) {
  fs.writeFileSync(
    path.join(dir, `favicon-${size}.png`),
    makePng(size)
  );
}

const entries = [16, 32, 48];
const pngs = entries.map(makePng);
const header = Buffer.alloc(6 + entries.length * 16);

header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);

let offset = header.length;

entries.forEach((size, i) => {
  const e = Buffer.alloc(16);
  e[0] = size;
  e[1] = size;
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  e.copy(header, 6 + i * 16);
  offset += pngs[i].length;
});

fs.writeFileSync(
  path.join(dir, "favicon.ico"),
  Buffer.concat([header, ...pngs])
);

console.log("Placeholder favicon files created.");
console.log("Original photo remains unchanged.");
console.log("IMPORTANT: These are placeholders, not converted photo favicons.");
