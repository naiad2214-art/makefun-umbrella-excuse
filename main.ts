import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After a hundred drizzles in your hallway, one sideways gust at the bus stop convinced me early retirement beat being a portable roof in a wind tunnel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
