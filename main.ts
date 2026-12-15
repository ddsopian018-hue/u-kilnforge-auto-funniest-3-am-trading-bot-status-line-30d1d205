import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Comic hinge: exact overnight damage ($4,812, 317 refreshes) builds a
 * credible status ping, then the confession swaps "strategy" for the
 * half-asleep truth — a bedtime story — as the final punch beat.
 */
const status = {
  time: "3:00 AM status",
  position: "still holding",
  loss: "down $4,812",
  refreshes: "refreshed the chart 317 times",
};

const confession = "I don't have a strategy anymore, I have a bedtime story";

const line =
  `${status.time}: ${status.position}, ${status.loss}, ` +
  `${status.refreshes}. ${confession}.`;

const configuredDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = configuredDir ? configuredDir : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
