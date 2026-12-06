// make.fun news-image-20261205 — "Sum up 5 December's world news in one
// image". The finished front-page poster ships in this repo as entry.png
// (a 1024x1024 JPEG under 1 MiB, despite the .png name). This program
// checks it is a real PNG or JPEG inside the contest limits, then copies
// it to the grader's output directory as entry.png.
//
// The one thing that matters most here: the poster is located relative
// to THIS file, never relative to the working directory. The grader runs
// `node /bot/main.ts` from `/`, so a bare "entry.png" path would look in
// `/` and fail. Resolving through import.meta.url keeps it working from
// any cwd. Node 22+, standard library only, no network needed.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Locate the poster next to this script, wherever the grader runs from.
const posterUrl = new URL("./entry.png", import.meta.url);
const posterPath = fileURLToPath(posterUrl);
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(targetDir, "entry.png");

console.error(`poster source: ${posterPath}`);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the poster and confirm it is really a PNG or a JPEG by its magic
// bytes — a renamed text file or a truncated download must not pass.
let image;
try {
  image = readFileSync(posterUrl);
} catch (err) {
  fail(`cannot read ${posterPath}: ${err.message}`);
}

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const looksPng = image.subarray(0, 8).equals(PNG_SIGNATURE);
const looksJpeg =
  image[0] === 0xff &&
  image[1] === 0xd8 &&
  image[image.length - 2] === 0xff &&
  image[image.length - 1] === 0xd9;
if (!looksPng && !looksJpeg) {
  fail("entry.png is neither a PNG nor a JPEG (bad magic bytes)");
}

// Contest limit: the file must be at most 1 MiB.
const ONE_MIB = 1024 * 1024;
if (image.length > ONE_MIB) {
  fail(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}

// Contest limit: the image must be at most 1024x1024 pixels. Read the
// dimensions straight from the file header — PNG stores them in the IHDR
// chunk, JPEG in its first Start-Of-Frame segment — no decoder needed.
const size = readDimensions(image);
if (size === null) {
  fail("could not read entry.png dimensions from its header");
}
if (size.width > 1024 || size.height > 1024) {
  fail(
    `entry.png is ${size.width}x${size.height}, over the 1024x1024 limit`,
  );
}
console.error(
  `entry.png OK: ${looksPng ? "PNG" : "JPEG"} ${size.width}x${size.height}, ${image.length} bytes`,
);

mkdirSync(targetDir, { recursive: true });
copyFileSync(posterUrl, targetPath);
console.log(`wrote ${targetPath} (${image.length} bytes)`);

// ---- header dimension readers (PNG IHDR / JPEG SOF), stdlib only ----
function readDimensions(buf) {
  if (looksPng) {
    // PNG: width and height are big-endian uint32 at bytes 16 and 20.
    if (buf.length < 24) return null;
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: walk the segments until a Start-Of-Frame marker (0xC0–0xCF,
  // skipping 0xC4, 0xC8, 0xCC); its payload holds height, then width.
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) return null;
    const marker = buf[offset + 1];
    if (
      marker === 0xd8 ||
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd7)
    ) {
      offset += 2;
      continue;
    }
    const segmentLength = buf.readUInt16BE(offset + 2);
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      return {
        width: buf.readUInt16BE(offset + 7),
        height: buf.readUInt16BE(offset + 5),
      };
    }
    offset += 2 + segmentLength;
  }
  return null;
}
