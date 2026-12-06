import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "With my last $100 I'd buy my mom a ticket home, a sack of rice, and credit to call her and say sorry — broke is temporary, but the people who fed you first are not replaceable.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
