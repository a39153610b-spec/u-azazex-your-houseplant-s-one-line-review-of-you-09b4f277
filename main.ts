import { mkdirSync, writeFileSync } from "node:fs";

// A houseplant's one-line performance review of its caretaker, written as
// plain text to /output/entry.txt.
const ENTRY =
  "He waters me like a rumor — rarely, briefly, and only when guests are coming.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
