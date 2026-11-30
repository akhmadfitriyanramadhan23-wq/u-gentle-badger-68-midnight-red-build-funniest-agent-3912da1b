// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives
// when the build is still red at midnight — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I promised a green build by midnight, so at 11:59 I deleted the red badge and committed 'badge was the bug'.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");
