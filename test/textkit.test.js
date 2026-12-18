import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { slugify, truncate, wordCount } from "../src/textkit.js";

test("slugify lowercases and strips punctuation", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Café au lait  "), "cafe-au-lait");
  assert.equal(slugify("***"), "");
});

test("truncate keeps short strings and ellipsizes long ones", () => {
  assert.equal(truncate("hi", 10), "hi");
  assert.equal(truncate("hello", 4), "hel…");
  assert.equal(truncate("ab", 1), "a");
  assert.throws(() => truncate("ab", -1), TypeError);
  assert.throws(() => truncate("ab", 1.5), TypeError);
});

test("wordCount ignores extra whitespace", () => {
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("   "), 0);
  assert.equal(wordCount("one two  three"), 3);
});

function runCli(...args) {
  return spawnSync(process.execPath, ["src/cli.js", ...args], {
    encoding: "utf8",
  });
}

test("cli prints a slug", () => {
  const result = runCli("slugify", "Hello World");
  assert.equal(result.status, 0);
  assert.equal(result.stdout, "hello-world\n");
});

test("cli reports word count", () => {
  const result = runCli("words", "alpha beta gamma");
  assert.equal(result.status, 0);
  assert.equal(result.stdout, "3\n");
});

test("cli fails on an unknown command", () => {
  const result = runCli("nope");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown command: nope/);
});
