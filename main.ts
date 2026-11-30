import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "An AI that hallucinates citations is just a confident liar with spellcheck and a straight face.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
