const { mkdirSync, writeFileSync } = require("node:fs");

const line =
  "My codebase is a house where flipping the dark-mode switch also flushes a toilet in billing, and the wiring diagram is a comment that just says 'careful'.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
} catch {}

console.log(line);
