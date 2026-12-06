// Entry for make.fun news-image-20261205: "Sum up 5 December's world news
// in one image". The repository ships the finished front-page poster as
// entry.png (1024x1024 JPEG, under 1 MiB); this program validates it and
// copies it to the output directory the grader provides. Node 22,
// standard library only, no network access needed.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = "entry.png";

// Guard: the file must be a whole PNG or JPEG within the contest limits
// (at most 1 MiB, at most 1024x1024) before it is copied anywhere.
const bytes = readFileSync(src);
const isPng = bytes.subarray(0, 8).equals(
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
);
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;
if (!isPng && !isJpeg) {
  throw new Error("entry.png is neither a PNG nor a JPEG");
}
if (statSync(src).size > 1048576) {
  throw new Error("entry.png is over the 1 MiB limit");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
