// Lanternfall Tactics hand-in: copy the playable game and its screenshots
// to the output directory and write the dossier the judge reads.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 1572864,
  screenshots: { max: 4, max_bytes: 1572864 },
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log("Lanternfall Tactics handed in: game, screenshots, dossier.json");
