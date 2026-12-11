import fs from "node:fs/promises";
import path from "node:path";

let fontPromise: Promise<Buffer> | null = null;

export function loadOgFont() {
  fontPromise ??= fs.readFile(
    path.join(process.cwd(), "assets", "NotoSerifDevanagari-Regular.ttf"),
  );
  return fontPromise;
}
