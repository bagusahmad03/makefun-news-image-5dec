// makefun-news-image-5dec — entry for make.fun news-image-20261205.
// Node 22, standard library only. The poster ships beside this file as entry.png;
// the program copies it byte-for-byte to the output directory.
// The grader writes to /output; locally, MAKEFUN_OUTPUT_DIR stands in for it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("./entry.png", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

copyFileSync(source, join(outDir, "entry.png"));

// Gate self-check (stderr only; the copy above always happens): the competition
// gate accepts a whole PNG/JPEG of at most 1 MiB and 1024x1024 px. Read the
// PNG IHDR so a local run flags an oversize poster before submission.
const bytes = statSync(source).size;
const head = readFileSync(source).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head.toString("ascii", 12, 16) === "IHDR";
if (!isPng) {
  console.error("entry.png: not a PNG with a readable IHDR");
} else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (bytes > 1048576) console.error(`entry.png: ${bytes} bytes exceeds 1048576`);
  if (width > 1024 || height > 1024) console.error(`entry.png: ${width}x${height} exceeds 1024x1024`);
}
