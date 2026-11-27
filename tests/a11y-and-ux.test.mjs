import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

function readSource(relPath) {
  return fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
}

function collectFiles(dirs, exts = /\.(ts|tsx|js|jsx|mjs)$/) {
  const files = [];
  for (const dirRel of dirs) {
    const dirAbs = path.join(PROJECT_ROOT, dirRel);
    if (!fs.existsSync(dirAbs)) continue;
    for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
      const fullPath = path.join(dirAbs, entry.name);
      if (entry.isDirectory()) {
        files.push(...collectFiles([path.join(dirRel, entry.name)], exts));
      } else if (exts.test(entry.name)) {
        files.push(path.relative(PROJECT_ROOT, fullPath));
      }
    }
  }
  return files;
}

function extractClassNameExprs(source) {
  const results = [];
  const pattern = /className\s*=\s*/g;
  let match;

  while ((match = pattern.exec(source)) !== null) {
    const idx = match.index + match[0].length;
    const ch = source[idx];

    if (ch === '"' || ch === "'") {
      const end = source.indexOf(ch, idx + 1);
      if (end !== -1) {
        results.push(source.slice(idx + 1, end));
      }
    } else if (ch === "{") {
      let depth = 0;
      let i = idx;
      let quote = null;
      while (i < source.length) {
        const c = source[i];
        if (quote) {
          if (c === "\\" && i + 1 < source.length) {
            i += 2;
            continue;
          }
          if (c === quote) {
            quote = null;
          }
        } else {
          if (c === '"' || c === "'" || c === "`") {
            quote = c;
          } else if (c === "{") {
            depth += 1;
          } else if (c === "}") {
            depth -= 1;
            if (depth === 0) {
              results.push(source.slice(idx + 1, i));
              break;
            }
          }
        }
        i += 1;
      }
    }
  }

  return results;
}

function extractAllOpeningTags(source, tagName) {
  const tags = [];
  const regex = new RegExp(`<${tagName}\\b`, "g");
  let startMatch;

  while ((startMatch = regex.exec(source)) !== null) {
    let i = startMatch.index + startMatch[0].length;
    let braceDepth = 0;
    let quote = null;

    while (i < source.length) {
      const c = source[i];
      if (quote) {
        if (c === "\\" && i + 1 < source.length) {
          i += 2;
          continue;
        }
        if (c === quote) {
          quote = null;
        }
      } else {
        if (c === '"' || c === "'" || c === "`") {
          quote = c;
        } else if (c === "{") {
          braceDepth += 1;
        } else if (c === "}") {
          braceDepth = Math.max(0, braceDepth - 1);
        } else if (c === ">" && braceDepth === 0) {
          tags.push(source.slice(startMatch.index, i + 1));
          break;
        }
      }
      i += 1;
    }
  }

  return tags;
}

function extractOpeningTag(source, tagName) {
  return extractAllOpeningTags(source, tagName)[0] ?? null;
}

test("A11y: every outline-none in app/ and components/ is paired with focus-visible:ring", () => {
  const files = collectFiles(["app", "components"], /\.(tsx|jsx)$/);
  for (const relPath of files) {
    const src = readSource(relPath);
    const classExprs = extractClassNameExprs(src);
    for (const expr of classExprs) {
      if (/\boutline-none\b/.test(expr)) {
        assert.match(
          expr,
          /focus-visible:ring/,
          `${relPath} uses outline-none without focus-visible:ring in className: ${expr}`
        );
      }
    }
  }
});

test("A11y: theme-switch.tsx has type='button', aria-label, and pure CSS dark:hidden / hidden dark:block", () => {
  const src = readSource("components/theme-switch.tsx");
  assert.match(src, /type\s*=\s*["']button["']/);
  assert.match(src, /aria-label\s*=/);
  assert.match(src, /\bdark:hidden\b/);
  assert.match(src, /\bhidden\b[^"']*\bdark:block\b/);
  assert.doesNotMatch(src, /\buseState\b/);
  assert.doesNotMatch(src, /\buseEffect\b/);
});

test("A11y & Touch: FilterBar, projects.tsx, and skills.tsx use aria-pressed, omit tablist/tab, and use >= 40px filter touch targets", () => {
  const filterBarSrc = readSource("components/filter-bar.tsx");
  assert.match(
    filterBarSrc,
    /aria-pressed\s*=/,
    "components/filter-bar.tsx should use aria-pressed on filter buttons"
  );
  assert.doesNotMatch(
    filterBarSrc,
    /role\s*=\s*["']tablist["']/,
    "components/filter-bar.tsx must not use role=\"tablist\""
  );
  assert.doesNotMatch(
    filterBarSrc,
    /role\s*=\s*["']tab["']/,
    "components/filter-bar.tsx must not use role=\"tab\""
  );

  const buttons = filterBarSrc.match(/<button[\s\S]*?<\/button>/g) ?? [];
  assert.ok(buttons.length > 0, "components/filter-bar.tsx must render filter <button>s");
  for (const btn of buttons) {
    assert.match(
      btn,
      /\b(min-h-10|min-h-11|min-h-\[40px\]|min-h-\[44px\]|h-10|h-11)\b/,
      "components/filter-bar.tsx filter button must have >= 40px height (min-h-10 / min-h-11)"
    );
  }

  for (const relPath of ["components/projects.tsx", "components/skills.tsx"]) {
    const src = readSource(relPath);
    assert.match(
      src,
      /<FilterBar\b/,
      `${relPath} should render the shared <FilterBar> component`
    );
    assert.doesNotMatch(
      src,
      /role\s*=\s*["']tablist["']/,
      `${relPath} must not use role="tablist"`
    );
    assert.doesNotMatch(
      src,
      /role\s*=\s*["']tab["']/,
      `${relPath} must not use role="tab"`
    );
  }
});

test("A11y & Layout: app/layout.tsx has skip link, MotionConfig reducedMotion='user', FOUC dark script, overflow-x-hidden, and zero template blobs", () => {
  const src = readSource("app/layout.tsx");

  assert.match(src, /href\s*=\s*["']#main-content["']/);
  assert.match(src, /\bsr-only\b/);
  assert.match(src, /\bfocus:not-sr-only\b/);
  assert.match(src, /<MotionConfig\b/);
  assert.match(src, /reducedMotion\s*=\s*["']user["']/);

  const headMatch = src.match(/<head>([\s\S]*?)<\/head>/);
  assert.ok(headMatch, "app/layout.tsx must render a <head> element");
  assert.match(headMatch[1], /<script\b/);
  assert.match(src, /localStorage/);
  assert.match(src, /classList\.add\(['"]dark['"]\)/);

  const bodyTag = extractOpeningTag(src, "body");
  assert.ok(bodyTag, "app/layout.tsx must render a <body> element");
  assert.match(bodyTag, /\boverflow-x-hidden\b/);

  assert.equal(
    src.toLowerCase().includes("#fbe2e3"),
    false,
    "app/layout.tsx must not contain #fbe2e3 pink blob"
  );
  assert.equal(
    src.toLowerCase().includes("#dbd7fb"),
    false,
    "app/layout.tsx must not contain #dbd7fb lavender blob"
  );
});

test("CSS: app/globals.css sets prefers-reduced-motion, button cursor: pointer, @media print (.no-print only), ::selection, and caret-color", () => {
  const css = readSource("app/globals.css");
  assert.match(
    css,
    /@media\s*\(\s*prefers-reduced-motion:\s*no-preference\s*\)\s*\{[\s\S]*?scroll-behavior:\s*smooth/
  );
  assert.match(css, /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{/);
  assert.match(css, /\bbutton\b[^{]*\{[^}]*cursor:\s*pointer/i);
  assert.match(css, /@media\s+print\s*\{/);
  const printBlock = css.slice(css.indexOf("@media print"));
  assert.doesNotMatch(
    printBlock,
    /(?:^|[,{\s])header\s*[,{]/m,
    "@media print must not hide bare <header> elements (breaks /cv header)"
  );
  assert.doesNotMatch(
    printBlock,
    /(?:^|[,{\s])footer\s*[,{]/m,
    "@media print must not hide bare <footer> elements; use .no-print"
  );
  assert.match(css, /::selection\s*\{/);
  assert.match(css, /\bcaret-color\s*:/);
});

test("Perf: every <Image> across components/ sets sizes=", () => {
  const componentFiles = collectFiles(["components"], /\.(tsx|jsx)$/);
  let imageCount = 0;

  for (const relPath of componentFiles) {
    const src = readSource(relPath);
    const imageTags = extractAllOpeningTags(src, "Image");
    for (const tag of imageTags) {
      imageCount += 1;
      assert.match(
        tag,
        /\bsizes\s*=/,
        `Every <Image> in ${relPath} must set sizes=`
      );
    }
  }

  assert.ok(imageCount >= 2, "Expected at least 2 <Image> elements in components/");
});

test("Forms & Feedback: contact.tsx has accessible labels, autoComplete='email', resets on success, and inline status/alert feedback", () => {
  const src = readSource("components/contact.tsx");
  assert.match(src, /<label[^>]*\bhtmlFor\s*=\s*["']senderEmail["']/);
  assert.match(src, /<label[^>]*\bhtmlFor\s*=\s*["']message["']/);
  assert.match(src, /autoComplete\s*=\s*["']email["']/);
  const resetsViaForm = /\.reset\s*\(/.test(src);
  const resetsViaControlledState =
    /setSenderEmail\(\s*["']{2}\s*\)/.test(src) &&
    /setMessage\(\s*["']{2}\s*\)/.test(src);
  assert.ok(
    resetsViaForm || resetsViaControlledState,
    "contact.tsx must reset email and message fields after successful submission"
  );
  assert.match(src, /role\s*=\s*\{[^}]*["']alert["'][^}]*["']status["']|role\s*=\s*["'](?:status|alert)["']/);
});

test("Navigation: lib/hooks.ts uses threshold: 0 with rootMargin so tall sections like Projects highlight on mobile", () => {
  const hooksSrc = readSource("lib/hooks.ts");
  assert.match(hooksSrc, /\bthreshold:\s*0\b/);
  assert.match(hooksSrc, /\brootMargin:\s*["'][^"']+["']/);
  for (const relPath of ["components/projects.tsx", "components/skills.tsx"]) {
    const src = readSource(relPath);
    assert.match(
      src,
      /useSectionInView\(/,
      `${relPath} must use useSectionInView`
    );
  }
});

test("Visibility: zero initial={{ opacity: 0 }} traps in section components", () => {
  const sectionFiles = [
    "components/header.tsx",
    "components/hero.tsx",
    "components/about.tsx",
    "components/projects.tsx",
    "components/skills.tsx",
    "components/experience-timeline.tsx",
    "components/contact.tsx",
  ];
  for (const relPath of sectionFiles) {
    const src = readSource(relPath);
    assert.doesNotMatch(
      src,
      /initial\s*=\s*\{\{\s*opacity\s*:\s*0\b/,
      `${relPath} must not contain initial={{ opacity: 0 }} visibility trap`
    );
  }
});

test("Craft & Cleanup: no border-l- or non-print text-[11px] in app/cv/page.tsx, /cv has <main id='main-content'>, no text-[0.68rem], no react-vertical-timeline-component", () => {
  const cvPage = readSource("app/cv/page.tsx");
  assert.match(
    cvPage,
    /<main\b[^>]*\bid\s*=\s*["']main-content["']/,
    "app/cv/page.tsx must expose <main id=\"main-content\"> for skip link and landmark navigation"
  );
  assert.doesNotMatch(
    cvPage,
    /\bborder-l-/,
    "app/cv/page.tsx must not use one-sided border-l- borders"
  );

  const cvWithoutPrintText11 = cvPage.replace(/\bprint:text-\[11px\]/g, "");
  assert.doesNotMatch(
    cvWithoutPrintText11,
    /\btext-\[11px\]/,
    "app/cv/page.tsx must not use text-[11px] outside print:"
  );

  const componentFiles = collectFiles(["components"], /\.(tsx|jsx)$/);
  for (const relPath of componentFiles) {
    const src = readSource(relPath);
    assert.equal(
      src.includes("text-[0.68rem]"),
      false,
      `${relPath} must not use micro-label text-[0.68rem]`
    );
  }

  const allSourceFiles = collectFiles(["app", "components", "lib", "context", "actions"]);
  for (const relPath of allSourceFiles) {
    const src = readSource(relPath);
    assert.equal(
      src.includes("react-vertical-timeline-component"),
      false,
      `${relPath} must not import react-vertical-timeline-component`
    );
  }
});

test("A11y & Navigation: header.tsx mobile menu toggle has aria-expanded, aria-controls, aria-label, Escape close, and #mobile-nav-menu", () => {
  const src = readSource("components/header.tsx");
  assert.match(src, /type\s*=\s*["']button["']/);
  assert.match(src, /aria-expanded\s*=/);
  assert.match(src, /aria-controls\s*=\s*["']mobile-nav-menu["']/);
  assert.match(src, /aria-label\s*=/);
  assert.match(src, /id\s*=\s*["']mobile-nav-menu["']/);
  assert.match(src, /["']Escape["']/);
});

test("Security & Hygiene: zero Direction Contract leakage in app/, components/, and lib/", () => {
  const files = collectFiles(["app", "components", "lib"]);
  const forbiddenMarkers = [
    "THESIS:",
    "OWN-WORLD:",
    "seed:5bb255676b9e1e06",
    "unreviewed and undocumented is unfinished",
  ];

  for (const relPath of files) {
    const src = readSource(relPath);
    for (const marker of forbiddenMarkers) {
      assert.equal(
        src.toLowerCase().includes(marker.toLowerCase()),
        false,
        `${relPath} must not leak Direction Contract marker "${marker}"`
      );
    }
  }
});
