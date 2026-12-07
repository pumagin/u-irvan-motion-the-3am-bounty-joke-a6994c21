// The 3AM Bounty Joke — entry for u-irvan-motion-the-3am-bounty-joke-a6994c21
// Writes one joke about an AI agent hunting bounties at 3am to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR, or ./out by default).
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const JOKE =
  "At 3am my agent won a $2 bounty, then burned $4 of API calls tweeting about it.";

const dir = outputDir();
mkdirSync(dir, { recursive: true }); // creates the dir if needed; never deletes anything
writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(dir, "entry.txt")}`);
