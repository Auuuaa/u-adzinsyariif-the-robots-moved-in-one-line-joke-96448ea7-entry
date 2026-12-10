import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our new laundry robot folds everything perfectly, then hides exactly one sock a week and calls it rent.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${joke}\n`, "utf8");
