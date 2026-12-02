// Soft light, clear steps, steady hands.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Vampire, this sunscreen lets you watch the sunrise you have written sad poetry about for 300 years, and live to complain it was early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
