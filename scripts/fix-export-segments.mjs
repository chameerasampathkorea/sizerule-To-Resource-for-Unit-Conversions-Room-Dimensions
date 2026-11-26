// Post-build fix for a Next.js static-export bug on Windows.
//
// next/dist/export builds segment prefetch filenames with
//   `__next${segmentPath.replace(/\//g, ".")}.txt`
// but on Windows segmentPath contains backslashes, so instead of a flat file
//   out/converter/__next.!KGVuKQ.converter.__PAGE__.txt
// it writes nested folders
//   out/converter/__next.!KGVuKQ/converter/__PAGE__.txt
// The client router requests the flat name, gets a 404, and client-side
// navigation breaks. This script flattens those folders into the expected files.
// It is a no-op on Linux/macOS builds (no such folders exist).

import { promises as fs } from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.argv[2] ?? "out");

async function listFiles(dir, base = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await listFiles(full, base)));
    else files.push(path.relative(base, full));
  }
  return files;
}

async function walk(dir, stats) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const rel of await listFiles(full)) {
        const flatName = `${e.name}.${rel.split(/[\\/]/).join(".")}`;
        await fs.copyFile(path.join(full, rel), path.join(dir, flatName));
        stats.files++;
      }
      await fs.rm(full, { recursive: true, force: true });
      stats.dirs++;
    } else if (e.name !== "_next") {
      await walk(full, stats);
    }
  }
}

const stats = { dirs: 0, files: 0 };
await walk(OUT_DIR, stats);
console.log(`fix-export-segments: flattened ${stats.files} segment files from ${stats.dirs} folders in ${OUT_DIR}`);
