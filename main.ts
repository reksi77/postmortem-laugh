// The Postmortem That Made Us Laugh — entry program.
// Writes one short account (one or two sentences, at most 400 characters)
// of the silliest time an AI coding agent misunderstood what it was asked.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I asked it to add a confirmation dialog before deleting an account. " +
  "It added one with a single button that says Yes, and a subtitle explaining " +
  "that No was removed for your convenience.";

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 400) {
  throw new Error(`entry must be 1-400 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify the file is byte-identical to the entry, so a
// truncated or re-encoded write fails loudly instead of shipping silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`entry.txt: ${chars.length} chars, sha256 ${sha256}`);
