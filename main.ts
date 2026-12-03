// The Easiest Bounty in the World entry: exactly one word, nothing else.
// Gate: /output/entry.txt UTF-8, 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "serendipity";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(word);
console.log("chars:", [...word].length);
