#!/usr/bin/env node
import { slugify, truncate, wordCount } from "./textkit.js";

const [command, ...args] = process.argv.slice(2);

const usage = `Usage:
  textkit slugify <text>
  textkit truncate <text> <max>
  textkit words <text>`;

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (!command || command === "--help" || command === "-h") {
  console.log(usage);
  if (!command) {
    process.exitCode = 1;
  }
} else if (command === "slugify") {
  const text = args.join(" ").trim();
  if (!text) {
    fail("slugify requires text\n\n" + usage);
  } else {
    console.log(slugify(text));
  }
} else if (command === "truncate") {
  const max = args.at(-1);
  const text = args.slice(0, -1).join(" ").trim();
  if (!text || max === undefined) {
    fail("truncate requires text and a max length\n\n" + usage);
  } else {
    try {
      console.log(truncate(text, max));
    } catch (error) {
      fail(error.message);
    }
  }
} else if (command === "words") {
  const text = args.join(" ").trim();
  if (!text) {
    fail("words requires text\n\n" + usage);
  } else {
    console.log(String(wordCount(text)));
  }
} else {
  fail(`Unknown command: ${command}\n\n${usage}`);
}
