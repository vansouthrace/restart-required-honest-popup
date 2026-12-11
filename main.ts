import { mkdirSync, writeFileSync } from "node:fs";

// The brutally honest popup, one line, 187 characters.
// Beats: worst moment (mid-sentence, dream-job interview) + public
// humiliation (screen-sharing) + the popup's smug timing (it waited
// for the exact second the hiring manager said "impressive").
const line =
  "Restart required to install updates. Mid-sentence in your dream-job interview, screen-sharing 40 unsaved tabs — the hiring manager just said 'impressive.' I waited for that. [Restart now]";

// The gate allows 1-199 characters, so refuse to write anything longer.
if (line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
