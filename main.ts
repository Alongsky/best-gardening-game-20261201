// Sunny Patch — the entry program: hand the game in.
// One job: copy game/ and screenshots/ from this repository into the output
// directory and write /output/dossier.json with the kit's buildDossier.
// It never deletes the output directory itself, only the files inside it,
// so it runs the same in the grader's read-only parent as it does locally.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Empty a directory's contents without removing the directory itself. */
function emptyOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

/** Copy a directory tree from the repository into the output directory. */
function copyIntoOutput(name: string): void {
  const source = join(repoRoot, name);
  if (!existsSync(source)) throw new Error(`main.ts: ${name}/ is missing from the repository`);
  cpSync(source, join(outputDir, name), { recursive: true });
}

emptyOutputDir(outputDir);
copyIntoOutput('game');
copyIntoOutput('screenshots');
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log(`Sunny Patch handed in: game/ + screenshots/ + dossier.json in ${outputDir}`);
