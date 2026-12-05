// Read the page caption contract from a maintained timeline.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { runInNewContext } from "node:vm";

const [mode, timeline] = process.argv.slice(2);
const filename = resolve(timeline);
if (!["module", "classic"].includes(mode)) throw new Error(`Unknown timeline mode: ${mode}`);

// These are trusted project timelines. Classic scripts declare PAGE_CUES in script scope.
const cues = mode === "module"
  ? (await import(pathToFileURL(filename))).PAGE_CUES
  : runInNewContext(readFileSync(filename, "utf8") + "\nPAGE_CUES", {}, { filename, timeout: 1000 });
if (!Array.isArray(cues) || cues.length === 0) {
  throw new Error("Timeline must export a non-empty PAGE_CUES array.");
}
console.log(JSON.stringify(cues.map(({ start, end, text, sourceLines = [text] }) => ({
  start, end, text, sourceLines,
}))));
