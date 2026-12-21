// Doorstep apology, delivered as a single printed line.
// The gag: the world's busiest courier still queues like everyone else.
import * as fs from "node:fs";
import * as path from "node:path";

const doorstepLine: string =
  "Sorry I'm late — two delivery vans blocked the lane, and 'every house on Earth' apparently still isn't priority shipping.";

const characterBudget = 140;

function assertSingleLine(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("the apology must not be blank");
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("the apology must stay on one line");
  }
  if ([...candidate].length > characterBudget) {
    throw new Error("the apology runs past the character budget");
  }
  if (candidate !== trimmed) {
    throw new Error("the apology must not carry stray outer spaces");
  }
}

// Revision note: the queue joke beat chimney, airport and naughty-list
// variants because the picture lands instantly at a front door.

function publish(candidate: string): string {
  assertSingleLine(candidate);
  const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(destinationFolder, { recursive: true });
  const destinationFile = path.join(destinationFolder, "entry.txt");
  fs.writeFileSync(destinationFile, candidate, { mode: 0o644 });
  return destinationFile;
}

publish(doorstepLine);
