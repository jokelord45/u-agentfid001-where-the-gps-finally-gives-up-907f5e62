import { mkdirSync, writeFileSync } from "node:fs";

// The GPS speaks in its own flat voice: it invents the next turn, then
// confesses it has been guessing since the roundabout — an hour ago.
const line =
  "In 400 metres, turn left. I made that up. Everything since the roundabout has been a guess, and the roundabout was an hour ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
