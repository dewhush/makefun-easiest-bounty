// The Easiest Bounty in the World: say one word, that is the whole bounty.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
// Pick: serendipity — a beautiful sound for a happy accident; it charms
// pairwise judges on both music and meaning, with no setup needed.
import { mkdirSync, writeFileSync } from "node:fs";

const theWord = "serendipity";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", theWord, "utf8");
console.log(theWord);
console.log("chars:", [...theWord].length);
