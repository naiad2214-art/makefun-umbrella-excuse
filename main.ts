import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After a hundred drizzles in your hallway, one sideways gust at the bus stop convinced me early retirement beat being a portable roof in a wind tunnel.";

if (line.length > 200) throw new Error(`line is ${line.length} characters, over the 200 limit`);
if (!line.endsWith(".")) throw new Error("the excuse must be one complete sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
