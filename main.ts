import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";

const opener = "Your Honor, I flipped to my cold side";
const middle = "to wake him; he called it a room upgrade";
const ending = "and extended his stay another hour.";

function alibi(): string {
  const parts: string[] = [opener, middle, ending];
  const line: string = parts.join(" ");
  return line;
}

function main(): void {
  const line: string = alibi();
  const tooShort: boolean = line.length < 1;
  const tooLong: boolean = line.length > 160;
  if (tooShort || tooLong) {
    throw new Error("alibi outside the 160-character gate");
  }
  makeDir("/output", { recursive: true });
  writeText("/output/entry.txt", line, "utf8");
}

main();
