import { mkdirSync, writeFileSync } from "node:fs";

// One line: our cat's name, and why it is called that.
// Speedbump earned his name the honest way: by lying flat
// across the hallway and tripping everyone who walks past.
// The gate wants 1-280 UTF-8 chars, one line, not only whitespace:
// this line is 85 characters, so it fits with room to spare.
const line =
  "Speedbump, because he lies flat across the hallway and trips everyone who walks past.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
