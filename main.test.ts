import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LINE } from "./main.ts";

test("entry is exactly one funny line of at most 200 characters", () => {
  assert.equal(LINE.split("\n").length, 1, "must be exactly one line");
  assert.ok(LINE.length >= 1 && LINE.length <= 200, `length ${LINE.length} must be 1..200`);
  assert.equal(LINE, LINE.trim(), "no leading/trailing whitespace");
  assert.match(LINE, /postman/i, "must be about the mailman");
  assert.match(LINE, /barked/i, "dog-voice beat: the dog barks first");
  assert.match(LINE, /best shift ever\.?$/i, "punchline must land at the end");
  console.log(`LINE (${LINE.length} chars): ${LINE}`);
});

test("program writes the same line to /output/entry.txt", () => {
  const written = readFileSync("/output/entry.txt", "utf8");
  assert.equal(written, LINE, "entry.txt must hold exactly the line, no trailing newline");
  assert.ok(written.length <= 200, `entry.txt is ${written.length} chars`);
});

test("entry is a complete dog review with a turn at the end", () => {
  assert.match(LINE, /Five stars/i, "reads like a review with a rating");
  assert.match(LINE, /I was the postman/i, "small triumph over the mailman");
  assert.ok(!LINE.includes("  "), "no double spaces");
});
