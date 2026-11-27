import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

function collectSourceFiles(dirs) {
  const files = [];
  for (const dirRel of dirs) {
    const dirAbs = path.join(PROJECT_ROOT, dirRel);
    if (!fs.existsSync(dirAbs)) continue;
    for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
      const fullPath = path.join(dirAbs, entry.name);
      if (entry.isDirectory()) {
        files.push(
          ...collectSourceFiles([path.join(dirRel, entry.name)])
        );
      } else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) {
        files.push(path.relative(PROJECT_ROOT, fullPath));
      }
    }
  }
  return files;
}

const AUDIT_FILES = collectSourceFiles(["lib", "app", "components"]);

const BANNED_AI_WORDS = [
  "crucial",
  "robust",
  "showcase",
  "showcasing",
  "delve",
  "meticulous",
  "meticulously",
  "pivotal",
  "landscape",
  "testament",
  "tapestry",
  "vibrant",
  "comprehensive",
  "leverage",
  "empower",
  "innovative",
  "cutting-edge",
  "passionate about",
  "highlighting",
  "underscoring",
  "fostering",
  "cultivating",
];

test("humanizer: zero em-dashes or en-dashes in copy, data, app, and components", () => {
  for (const relPath of AUDIT_FILES) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    assert.equal(
      content.includes("\u2014"),
      false,
      `${relPath} must not contain em-dash (—)`
    );
    assert.equal(
      content.includes("\u2013"),
      false,
      `${relPath} must not contain en-dash (–)`
    );
  }
});

test("humanizer: zero banned AI cliché words across lib, app, and components", () => {
  for (const relPath of AUDIT_FILES) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    for (const phrase of BANNED_AI_WORDS) {
      const escaped = phrase
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\s+/g, "\\s+");
      const re = new RegExp(`\\b${escaped}\\b`, "i");
      assert.doesNotMatch(
        content,
        re,
        `${relPath} must not contain banned AI cliché "${phrase}"`
      );
    }
  }
});

test("humanizer: zero 'not just ... but', 'not X, it's Y', or 'not merely' patterns", () => {
  const patterns = [
    { name: "not just ... but", re: /\bnot\s+just\b[^.!?\n]*\bbut\b/i },
    {
      name: "not X, it's Y",
      re: /\bnot\s+[^,.!?\n]+,\s*(?:it['\u2019]?s|it\s+is)\b/i,
    },
    { name: "not merely", re: /\bnot\s+merely\b/i },
  ];

  for (const relPath of AUDIT_FILES) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    for (const { name, re } of patterns) {
      assert.doesNotMatch(
        content,
        re,
        `${relPath} must not contain "${name}" rhetoric pattern`
      );
    }
  }
});

test("humanizer: zero emojis in UI components, app pages, and copy/data", () => {
  const knownLegacyEmojis = ["\u2705", "\uD83D\uDE80", "\u231A"];
  // Extended_Pictographic includes © (U+00A9) in Unicode, so exclude © explicitly.
  const emojiRegex = /(?!\u00A9)\p{Extended_Pictographic}/u;

  for (const relPath of AUDIT_FILES) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    for (const emoji of knownLegacyEmojis) {
      assert.equal(
        content.includes(emoji),
        false,
        `${relPath} must not contain emoji ${emoji}`
      );
    }
    const match = content.match(emojiRegex);
    assert.equal(
      match,
      null,
      `${relPath} must not contain pictographic emoji (found "${match?.[0]}")`
    );
  }
});

test("humanizer: zero placeholder or lorem ipsum text", () => {
  const placeholderPatterns = [
    /\blorem\s+ipsum\b/i,
    /\bdolor\s+sit\s+amet\b/i,
    /\bcoming\s+soon\b/i,
    /\bTODO\b/,
    /\bFIXME\b/,
    /\bplaceholder\s+text\b/i,
  ];

  for (const relPath of AUDIT_FILES) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    for (const re of placeholderPatterns) {
      assert.doesNotMatch(
        content,
        re,
        `${relPath} must not contain placeholder text matching ${re}`
      );
    }
  }
});
