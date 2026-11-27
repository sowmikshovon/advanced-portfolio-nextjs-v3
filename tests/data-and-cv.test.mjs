import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const ts = require(path.join(PROJECT_ROOT, "node_modules", "typescript"));

const ASSET_EXT_RE = /\.(png|jpe?g|webp|svg)$/i;

function createTsLoader(projectRoot) {
  const cache = new Map();
  const importedAssetsByModule = new Map();

  function resolveFile(basePath) {
    const candidates = [
      basePath,
      `${basePath}.ts`,
      `${basePath}.tsx`,
      `${basePath}.js`,
      `${basePath}.mjs`,
      path.join(basePath, "index.ts"),
      path.join(basePath, "index.tsx"),
      path.join(basePath, "index.js"),
    ];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return candidate;
      }
    }
    return null;
  }

  function loadModule(relOrAbsPath) {
    const absPath = path.isAbsolute(relOrAbsPath)
      ? relOrAbsPath
      : path.resolve(projectRoot, relOrAbsPath);

    if (cache.has(absPath)) {
      return cache.get(absPath).exports;
    }

    const source = fs.readFileSync(absPath, "utf8");
    const { outputText } = ts.transpileModule(source, {
      fileName: absPath,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        jsx: ts.JsxEmit.React,
        esModuleInterop: true,
        resolveJsonModule: true,
      },
    });

    const mod = { exports: {} };
    cache.set(absPath, mod);

    const assetsForModule = [];
    importedAssetsByModule.set(absPath, assetsForModule);

    const nodeRequire = createRequire(absPath);

    const customRequire = (specifier) => {
      if (specifier.startsWith("@/")) {
        const mappedPath = path.resolve(projectRoot, specifier.slice(2));
        if (ASSET_EXT_RE.test(mappedPath)) {
          assetsForModule.push(mappedPath);
          return { src: "/stub" };
        }
        const resolved = resolveFile(mappedPath);
        if (!resolved) {
          throw new Error(
            `Cannot resolve alias import '${specifier}' from ${absPath}`
          );
        }
        return loadModule(resolved);
      }

      if (specifier.startsWith("./") || specifier.startsWith("../")) {
        const mappedPath = path.resolve(path.dirname(absPath), specifier);
        if (ASSET_EXT_RE.test(mappedPath)) {
          assetsForModule.push(mappedPath);
          return { src: "/stub" };
        }
        const resolved = resolveFile(mappedPath);
        if (!resolved) {
          throw new Error(
            `Cannot resolve relative import '${specifier}' from ${absPath}`
          );
        }
        return loadModule(resolved);
      }

      return nodeRequire(specifier);
    };

    const fn = new Function(
      "exports",
      "require",
      "module",
      "__filename",
      "__dirname",
      `${outputText}\n//# sourceURL=${absPath}`
    );
    fn(mod.exports, customRequire, mod, absPath, path.dirname(absPath));

    return mod.exports;
  }

  return { loadModule, importedAssetsByModule };
}

function collectFiles(dirRel) {
  const absDir = path.join(PROJECT_ROOT, dirRel);
  const out = [];
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const full = path.join(absDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(path.join(dirRel, entry.name)));
    } else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) {
      out.push(path.relative(PROJECT_ROOT, full));
    }
  }
  return out;
}

const loader = createTsLoader(PROJECT_ROOT);
const utils = loader.loadModule("lib/utils.ts");
const data = loader.loadModule("lib/data.ts");
const cvData = loader.loadModule("lib/cv-data.ts");

test("lib/utils.ts: validateString handles valid strings, boundaries, and non-strings", () => {
  assert.equal(utils.validateString("hello", 10), true);
  assert.equal(utils.validateString("abc", 3), true);
  assert.equal(utils.validateString("a", 1), true);
  assert.equal(utils.validateString("abcd", 3), false);
  assert.equal(utils.validateString("", 10), false);
  assert.equal(utils.validateString("", 0), false);
  assert.equal(utils.validateString(" ", 10), true);
  assert.equal(utils.validateString(null, 10), false);
  assert.equal(utils.validateString(undefined, 10), false);
  assert.equal(utils.validateString(123, 10), false);
  assert.equal(utils.validateString(true, 10), false);
  assert.equal(utils.validateString({}, 10), false);
  assert.equal(utils.validateString(["a"], 10), false);
});

test("lib/utils.ts: validateEmail validates emails and rejects malformed or oversized inputs", () => {
  assert.equal(utils.validateEmail("sowmik@example.com"), true);
  assert.equal(utils.validateEmail("  user.name+tag@lut.fi  "), true);
  assert.equal(utils.validateEmail("a@b.fi", 6), true);
  assert.equal(utils.validateEmail("a@b.co", 5), false);
  assert.equal(utils.validateEmail(""), false);
  assert.equal(utils.validateEmail("   "), false);
  assert.equal(utils.validateEmail("not-an-email"), false);
  assert.equal(utils.validateEmail("@example.com"), false);
  assert.equal(utils.validateEmail("user@"), false);
  assert.equal(utils.validateEmail("user@domain"), false);
  assert.equal(utils.validateEmail("user name@example.com"), false);
  assert.equal(utils.validateEmail("user@exa mple.com"), false);
  assert.equal(utils.validateEmail("a@b@c.com"), false);
  assert.equal(utils.validateEmail(null), false);
  assert.equal(utils.validateEmail(undefined), false);
  assert.equal(utils.validateEmail(42), false);
  assert.equal(utils.validateEmail({ email: "a@b.com" }), false);
});

test("lib/utils.ts: getErrorMessage extracts readable messages and falls back safely", () => {
  assert.equal(utils.getErrorMessage(new Error("boom")), "boom");
  assert.equal(utils.getErrorMessage(new TypeError("bad type")), "bad type");
  assert.equal(utils.getErrorMessage({ message: "obj error" }), "obj error");
  assert.equal(utils.getErrorMessage({ message: 500 }), "500");
  assert.equal(utils.getErrorMessage("plain string"), "plain string");
  assert.equal(utils.getErrorMessage(""), "");
  assert.equal(utils.getErrorMessage(null), "Something went wrong");
  assert.equal(utils.getErrorMessage(undefined), "Something went wrong");
  assert.equal(utils.getErrorMessage(123), "Something went wrong");
  assert.equal(utils.getErrorMessage({}), "Something went wrong");
});

test("lib/cv-data.ts: resolveDirectCvUrl resolves Drive, Dropbox, local, direct HTTPS, and unsafe/empty URLs", () => {
  const fallback = cvData.cvConfig.fallbackLocalPath;
  assert.equal(fallback, "/SowmikShovonKarmakarCV.pdf");

  assert.equal(
    cvData.resolveDirectCvUrl(
      "https://drive.google.com/file/d/10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs/view?usp=drive_link"
    ),
    "https://drive.google.com/uc?export=download&id=10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs"
  );

  assert.equal(
    cvData.resolveDirectCvUrl("https://drive.google.com/open?id=ABC_123"),
    "https://drive.google.com/uc?export=download&id=ABC_123"
  );

  assert.equal(
    cvData.resolveDirectCvUrl(
      "https://docs.google.com/file/d/DOC_456/edit"
    ),
    "https://drive.google.com/uc?export=download&id=DOC_456"
  );

  assert.equal(
    cvData.resolveDirectCvUrl(
      "https://www.dropbox.com/s/abc123/resume.pdf?dl=0"
    ),
    "https://www.dropbox.com/s/abc123/resume.pdf?dl=1"
  );

  assert.equal(
    cvData.resolveDirectCvUrl("https://dropbox.com/s/abc123/resume.pdf"),
    "https://dropbox.com/s/abc123/resume.pdf?dl=1"
  );

  assert.equal(
    cvData.resolveDirectCvUrl("https://cdn.example.com/Sowmik_CV.pdf"),
    "https://cdn.example.com/Sowmik_CV.pdf"
  );

  assert.equal(cvData.resolveDirectCvUrl("/foo.pdf"), "/foo.pdf");
  assert.equal(cvData.resolveDirectCvUrl("//evil.example/cv.pdf"), fallback);
  assert.equal(cvData.resolveDirectCvUrl("javascript:alert(1)"), fallback);
  assert.equal(
    cvData.resolveDirectCvUrl("data:text/plain;base64,SGVsbG8="),
    fallback
  );
  assert.equal(cvData.resolveDirectCvUrl(""), fallback);
  assert.equal(cvData.resolveDirectCvUrl("   "), fallback);
  assert.equal(cvData.resolveDirectCvUrl(undefined), fallback);
});

test("lib/data.ts: educationData has 6 reverse-chronological entries, valid entryType, LUT early, and zero SSC/HSC", () => {
  assert.ok(Array.isArray(data.educationData));
  assert.equal(data.educationData.length, 6);

  const validEntryTypes = new Set(["work", "education", "learning"]);
  for (const entry of data.educationData) {
    assert.ok(
      validEntryTypes.has(entry.entryType),
      `Invalid entryType "${entry.entryType}" on "${entry.title}"`
    );
    assert.doesNotMatch(
      `${entry.title} ${entry.location} ${entry.description}`,
      /\b(SSC|HSC)\b/i,
      `educationData must not contain SSC/HSC entry: ${entry.title}`
    );
  }

  assert.match(
    data.educationData[0].date,
    /2026|Present/i,
    `Expected first educationData entry date to start with 2026/Present, got "${data.educationData[0].date}"`
  );

  const earlyCombined = data.educationData
    .slice(0, 2)
    .map((entry) => `${entry.title} ${entry.location} ${entry.description}`)
    .join(" ");
  assert.match(
    earlyCombined,
    /LUT University/i,
    "Expected an early educationData entry to reference LUT University"
  );

  const startYears = data.educationData.map((entry) => {
    const match = entry.date.match(/\b(20\d{2})\b/);
    assert.ok(match, `Expected a 4-digit year in date "${entry.date}"`);
    return Number(match[1]);
  });
  for (let i = 1; i < startYears.length; i += 1) {
    assert.ok(
      startYears[i - 1] >= startYears[i],
      `educationData must be reverse-chronological: ${data.educationData[i - 1].date} came before ${data.educationData[i].date}`
    );
  }
});

test("lib/cv-data.ts: cvProfile has LUT MSc first, BSc last, 6 featured projects, and 4 skill categories", () => {
  const edu = cvData.cvProfile.education;
  assert.ok(Array.isArray(edu));
  assert.equal(edu.length, 3);
  assert.equal(
    edu[0].title,
    "MSc in Software Product Management and Business"
  );
  assert.match(edu[0].institution, /LUT University/i);
  assert.equal(edu[edu.length - 1].title, "BSc");
  assert.match(edu[edu.length - 1].institution, /BRAC University/i);

  assert.equal(cvData.cvProfile.featuredProjects.length, 6);
  assert.equal(Object.keys(cvData.cvProfile.skillCategories).length, 4);
});

test("lib/data.ts: projectsData has 9 projects with valid GitHub URLs, liveUrl, and existing public/ assets", () => {
  assert.ok(Array.isArray(data.projectsData));
  assert.equal(data.projectsData.length, 9);

  for (const project of data.projectsData) {
    assert.equal(typeof project.githubUrl, "string");
    assert.ok(
      project.githubUrl.startsWith("https://github.com/sowmikshovon/") &&
        project.githubUrl.length > "https://github.com/sowmikshovon/".length,
      `Project "${project.title}" githubUrl invalid: "${project.githubUrl}"`
    );

    assert.ok(
      Object.prototype.hasOwnProperty.call(project, "liveUrl"),
      `Project "${project.title}" must define liveUrl`
    );
    assert.ok(
      project.liveUrl === null ||
        (typeof project.liveUrl === "string" &&
          project.liveUrl.startsWith("https://")),
      `Project "${project.title}" liveUrl must be null or https://, got "${project.liveUrl}"`
    );

    assert.deepEqual(project.imageUrl, { src: "/stub" });
  }

  const deployedTitles = [
    "Spotify Full-Stack Clone",
    "Advanced Portfolio",
    "Anime Vault",
    "Terminal Portfolio",
  ];
  for (const title of deployedTitles) {
    const project = data.projectsData.find((p) => p.title === title);
    assert.ok(project, `Expected deployed project "${title}"`);
    assert.equal(typeof project.liveUrl, "string");
    assert.ok(project.liveUrl.startsWith("https://"));
  }

  const dataAbsPath = path.resolve(PROJECT_ROOT, "lib/data.ts");
  const publicDir = path.resolve(PROJECT_ROOT, "public");
  const importedAssets = loader.importedAssetsByModule.get(dataAbsPath) ?? [];

  assert.equal(
    importedAssets.length,
    9,
    "Expected lib/data.ts to import 9 project images"
  );
  for (const assetPath of importedAssets) {
    const resolvedAsset = path.resolve(assetPath);
    assert.ok(
      resolvedAsset.startsWith(publicDir + path.sep),
      `Imported image must live under public/: ${resolvedAsset}`
    );
    assert.ok(
      fs.existsSync(resolvedAsset),
      `Imported image does not exist on disk: ${resolvedAsset}`
    );
  }

  assert.ok(
    fs.existsSync(path.join(publicDir, "Untitled-3.jpg")),
    "Portrait public/Untitled-3.jpg must exist"
  );
  assert.ok(
    fs.existsSync(path.join(publicDir, "SowmikShovonKarmakarCV.pdf")),
    "Bundled CV public/SowmikShovonKarmakarCV.pdf must exist"
  );
});

test("lib/data.ts: skillsData has 45 unique skills covering all skillCategories entries", () => {
  assert.equal(data.skillsData.length, 45);
  const skillsSet = new Set(data.skillsData);
  assert.equal(
    skillsSet.size,
    45,
    "skillsData must contain 45 unique skills with no duplicates"
  );

  const categorizedSkills = [];
  for (const [category, skills] of Object.entries(data.skillCategories)) {
    for (const skill of skills) {
      assert.ok(
        skillsSet.has(skill),
        `Skill "${skill}" in skillCategories["${category}"] is missing from skillsData`
      );
      categorizedSkills.push(skill);
    }
  }

  const categorizedSet = new Set(categorizedSkills);
  assert.equal(
    categorizedSet.size,
    categorizedSkills.length,
    "skillCategories must not duplicate skills across categories"
  );
  assert.equal(
    categorizedSet.size,
    skillsSet.size,
    "Every skill in skillsData must appear in skillCategories"
  );
});

test("location standardization: Tampere, Finland, LUT University, Finland, Finland & EU, zero Lahti or Helsinki", () => {
  assert.ok(
    cvData.cvProfile.location.includes("Tampere, Finland"),
    `Expected cvProfile.location to include "Tampere, Finland", got "${cvData.cvProfile.location}"`
  );
  assert.equal(data.educationData[0].location, "Finland & EU");
  assert.equal(data.educationData[1].location, "LUT University, Finland");

  const filesToCheck = [...collectFiles("lib"), ...collectFiles("components")];
  for (const relPath of filesToCheck) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
    assert.doesNotMatch(
      content,
      /\b(Lahti|Helsinki)\b/i,
      `${relPath} must not contain Lahti or Helsinki`
    );
  }
});
