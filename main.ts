// Fortune in One Breath — writes one single-sentence fortune (1-80 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const fortune =
  "Your attention is the one thing the feed cannot refund once you spend it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
