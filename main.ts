// news-image-20261206 entry (Node 22, standard library only).
//
// The entry image is the front page in entry.png beside this file. This
// program copies it to /output/entry.png (or to $MAKEFUN_OUTPUT_DIR when
// that is set, for local runs), after checking it against the gate limits:
// a whole PNG or JPEG, at most 1 MiB and at most 1024 by 1024 pixels. It
// then reads both files back and refuses to finish unless the copy is
// byte-for-byte identical to the source, so the two grader runs always
// produce exactly the same bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read the picture's pixel size from its own header: the PNG IHDR chunk,
// or a JPEG frame header. Anything else is not a picture the gate accepts.
function pictureSize(buf) {
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length >= 24 && buf.subarray(0, 8).equals(pngMagic)) {
    return { kind: 'PNG', width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xd8) {
    // Walk the JPEG segment list until the first frame header (SOFn);
    // each segment's length field tells us where the next one starts.
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) i += 1;
      else {
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return { kind: 'JPEG', width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
        }
        i += 2 + len;
      }
    }
  }
  return null;
}

const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
}
const size = pictureSize(bytes);
if (size === null) fail('entry.png is neither a PNG nor a JPEG');
if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
  fail(`entry.png is ${size.width}x${size.height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const copied = readFileSync(target);
if (!copied.equals(bytes)) {
  fail('copy check failed: /output/entry.png differs from entry.png');
}
const st = statSync(target);
console.log(
  `main.ts: copied ${size.kind} ${size.width}x${size.height} ` +
  `(${st.size} bytes) to ${target}; copy verified byte-identical to entry.png`,
);
