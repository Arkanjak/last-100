import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My last $100 buys a bus ticket home, one hot meal for my mother, and keeps $20 for the ride back — broke is temporary, but showing up for the woman who raised me is not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
