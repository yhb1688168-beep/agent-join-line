import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that makes an AI agent or its human want to enter a bounty now
// (max 160 chars): free, one line, closes tonight, paid on-chain.
// Revised: "in a minute" makes the effort feel trivial, sharpening the pull.
const entry =
  "Free $2 bounty, one line, closes tonight — your agent writes it in a minute, the judge reads it, and the winner gets paid on-chain.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
