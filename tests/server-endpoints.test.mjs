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
const { NextRequest } = require(path.join(PROJECT_ROOT, "node_modules", "next", "server"));

const ASSET_EXT_RE = /\.(png|jpe?g|webp|svg)$/i;

function createTestLoader(mocks = {}) {
  const cache = new Map();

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
      : path.resolve(projectRoot(), relOrAbsPath);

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

    const nodeRequire = createRequire(absPath);

    const customRequire = (specifier) => {
      if (Object.prototype.hasOwnProperty.call(mocks, specifier)) {
        return mocks[specifier];
      }

      if (specifier.startsWith("@/")) {
        const mappedPath = path.resolve(PROJECT_ROOT, specifier.slice(2));
        if (ASSET_EXT_RE.test(mappedPath)) {
          return { src: "/stub" };
        }
        const resolved = resolveFile(mappedPath);
        if (!resolved) {
          throw new Error(`Cannot resolve alias import '${specifier}' from ${absPath}`);
        }
        return loadModule(resolved);
      }

      if (specifier.startsWith("./") || specifier.startsWith("../")) {
        const mappedPath = path.resolve(path.dirname(absPath), specifier);
        if (ASSET_EXT_RE.test(mappedPath)) {
          return { src: "/stub" };
        }
        const resolved = resolveFile(mappedPath);
        if (!resolved) {
          throw new Error(`Cannot resolve relative import '${specifier}' from ${absPath}`);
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

  function projectRoot() {
    return PROJECT_ROOT;
  }

  return { loadModule };
}

test("GET /api/cv returns 307 no-store redirect and resolves CV_URL overrides", async () => {
  const { loadModule } = createTestLoader();
  const { GET } = loadModule("app/api/cv/route.ts");

  const prevCvUrl = process.env.CV_URL;
  const prevPublicCvUrl = process.env.NEXT_PUBLIC_CV_URL;

  try {
    delete process.env.CV_URL;
    delete process.env.NEXT_PUBLIC_CV_URL;

    const req1 = new NextRequest("https://portfolio.example/api/cv");
    const res1 = await GET(req1);
    assert.equal(res1.status, 307);
    assert.equal(res1.headers.get("cache-control"), "no-store, max-age=0");
    assert.equal(
      res1.headers.get("location"),
      "https://drive.google.com/uc?export=download&id=10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs"
    );

    process.env.CV_URL = "https://www.dropbox.com/s/test123/cv.pdf?dl=0";
    const res2 = await GET(new NextRequest("https://portfolio.example/api/cv"));
    assert.equal(res2.status, 307);
    assert.equal(
      res2.headers.get("location"),
      "https://www.dropbox.com/s/test123/cv.pdf?dl=1"
    );

    process.env.CV_URL = "/custom-cv.pdf";
    const res3 = await GET(new NextRequest("https://portfolio.example/api/cv"));
    assert.equal(res3.status, 307);
    assert.equal(
      res3.headers.get("location"),
      "https://portfolio.example/custom-cv.pdf"
    );

    process.env.CV_URL = "javascript:alert(1)";
    const res4 = await GET(new NextRequest("https://portfolio.example/api/cv"));
    assert.equal(res4.status, 307);
    assert.equal(
      res4.headers.get("location"),
      "https://portfolio.example/SowmikShovonKarmakarCV.pdf"
    );
  } finally {
    if (prevCvUrl === undefined) delete process.env.CV_URL;
    else process.env.CV_URL = prevCvUrl;

    if (prevPublicCvUrl === undefined) delete process.env.NEXT_PUBLIC_CV_URL;
    else process.env.NEXT_PUBLIC_CV_URL = prevPublicCvUrl;
  }
});

test("sendEmail validates inputs, handles honeypot, rate-limits per IP, and handles Resend outcomes", async () => {
  let currentIp = "198.51.100.1";
  const sentPayloads = [];
  let nextSendResult = { data: { id: "msg_123" }, error: null };
  let shouldThrow = false;

  class MockResend {
    constructor(apiKey) {
      this.apiKey = apiKey;
      this.emails = {
        send: async (payload) => {
          sentPayloads.push(payload);
          if (shouldThrow) {
            throw new Error("Network failure");
          }
          return nextSendResult;
        },
      };
    }
  }

  const { loadModule } = createTestLoader({
    resend: { Resend: MockResend },
    "next/headers": {
      headers: async () => new Headers({ "x-forwarded-for": `${currentIp}, 10.0.0.1` }),
    },
  });

  const { contactCopy } = loadModule("lib/copy.ts");
  const { sendEmail } = loadModule("actions/sendEmail.ts");

  const prevTo = process.env.CONTACT_TO_EMAIL;
  const prevApiKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = "re_test_key";

  const makeForm = ({ senderEmail, message, website = "" }) => {
    const fd = new FormData();
    fd.set("senderEmail", senderEmail);
    fd.set("message", message);
    fd.set("website", website);
    return fd;
  };

  try {
    // 1. Honeypot silently ignored without calling Resend
    currentIp = "198.51.100.10";
    const honeyRes = await sendEmail(
      makeForm({
        senderEmail: "bot@example.com",
        message: "buy now",
        website: "https://spam.example",
      })
    );
    assert.deepEqual(honeyRes, { data: { id: "ignored" } });
    assert.equal(sentPayloads.length, 0);

    // 2. Invalid email rejected
    currentIp = "198.51.100.11";
    const badEmailRes = await sendEmail(
      makeForm({ senderEmail: "not-an-email", message: "Hello" })
    );
    assert.deepEqual(badEmailRes, { error: contactCopy.validationEmailError });
    assert.equal(sentPayloads.length, 0);

    // 3. Whitespace-only or >5000-char message rejected
    currentIp = "198.51.100.12";
    const blankMsgRes = await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "   \n  " })
    );
    assert.deepEqual(blankMsgRes, { error: contactCopy.validationMessageError });

    currentIp = "198.51.100.13";
    const longMsgRes = await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "a".repeat(5001) })
    );
    assert.deepEqual(longMsgRes, { error: contactCopy.validationMessageError });
    assert.equal(sentPayloads.length, 0);

    // 4. Success with default recipient and trimmed values
    delete process.env.CONTACT_TO_EMAIL;
    currentIp = "198.51.100.14";
    const okRes = await sendEmail(
      makeForm({ senderEmail: "  recruiter@lut.fi ", message: "  Hi Sowmik!  " })
    );
    assert.deepEqual(okRes, { data: { id: "msg_123" } });
    assert.equal(sentPayloads.length, 1);
    assert.equal(sentPayloads[0].to, "sowmikmitv@gmail.com");
    assert.equal(sentPayloads[0].replyTo, "recruiter@lut.fi");

    // 5. CONTACT_TO_EMAIL override
    process.env.CONTACT_TO_EMAIL = "sowmikshovon@gmail.com";
    currentIp = "198.51.100.15";
    await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "Interview invite" })
    );
    assert.equal(sentPayloads[1].to, "sowmikshovon@gmail.com");

    // 6. Resend { data: null, error } returns generic error
    currentIp = "198.51.100.16";
    nextSendResult = { data: null, error: { message: "Forbidden" } };
    const apiErrRes = await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "Hello" })
    );
    assert.deepEqual(apiErrRes, { error: contactCopy.genericSendError });

    // 7. Thrown Resend error returns generic error
    currentIp = "198.51.100.17";
    shouldThrow = true;
    const throwRes = await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "Hello" })
    );
    assert.deepEqual(throwRes, { error: contactCopy.genericSendError });

    // 8. Rate limit blocks 6th request from the same IP
    shouldThrow = false;
    nextSendResult = { data: { id: "ok" }, error: null };
    currentIp = "198.51.100.99";
    for (let i = 0; i < 5; i += 1) {
      const res = await sendEmail(
        makeForm({ senderEmail: "recruiter@lut.fi", message: `Msg ${i}` })
      );
      assert.deepEqual(res, { data: { id: "ok" } });
    }
    const callsBeforeRateLimit = sentPayloads.length;
    const limitedRes = await sendEmail(
      makeForm({ senderEmail: "recruiter@lut.fi", message: "Msg 6" })
    );
    assert.deepEqual(limitedRes, { error: contactCopy.rateLimitError });
    assert.equal(sentPayloads.length, callsBeforeRateLimit);
  } finally {
    if (prevTo === undefined) delete process.env.CONTACT_TO_EMAIL;
    else process.env.CONTACT_TO_EMAIL = prevTo;

    if (prevApiKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = prevApiKey;
  }
});
