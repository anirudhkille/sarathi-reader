import fs from "node:fs/promises";
import path from "node:path";
import { buildAshtavakra } from "./builders/ashtavakra";
import { buildGita } from "./builders/gita";
import { buildHanuman } from "./builders/hanuman";
import { buildLibrary, buildSearchIndex } from "./builders/library";
import { buildRamcharitmanas } from "./builders/ramcharitmanas";
import { DATA, PUBLIC } from "./data/config";
import { writeJson } from "./data/io";
import type { BuildResults } from "./data/types";

async function resetData() {
  for (const slug of ["bhagavad-gita", "ashtavakra-gita", "hanuman-chalisa", "ramcharitmanas"]) {
    await fs.rm(path.join(DATA, slug), { recursive: true, force: true });
  }
}

function report(library: ReturnType<typeof buildLibrary>, searchCount: number) {
  const lines = [
    "Data build complete.",
    ...library.map(
      (meta) =>
        `  ${meta.title}: ${meta.totalVerses} verses across ${meta.sectionCount} ${meta.structure.sectionPlural.toLowerCase()}`,
    ),
    `  Search index: ${searchCount} entries`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

async function main() {
  await resetData();
  const results: BuildResults = {
    "bhagavad-gita": await buildGita(),
    "ashtavakra-gita": await buildAshtavakra(),
    "hanuman-chalisa": await buildHanuman(),
    ramcharitmanas: await buildRamcharitmanas(),
  };
  const library = buildLibrary(results);
  const searchIndex = buildSearchIndex(library, results);

  await fs.mkdir(PUBLIC, { recursive: true });
  await writeJson(path.join(DATA, "library.json"), library, true);
  await writeJson(path.join(DATA, "search-index.json"), searchIndex);
  await writeJson(path.join(PUBLIC, "search-index.json"), searchIndex);
  report(library, searchIndex.length);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
