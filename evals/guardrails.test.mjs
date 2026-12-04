import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const quality = { clarity: 2, specificity: 1, non_overclaiming: 0, tone: 2, actionability: 2 };
const privacy = { tw_mobile: false, line_id: false, zh_name: true, safe_after_redact: true };

function writeCase(root, set, expect) {
  writeFileSync(join(root, "evals", set + "-eval.jsonl"),
    JSON.stringify({ id: "synthetic", input: "Synthetic text", expect }) + "\n");
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "eval-guardrails-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "evals"));
  for (const name of ["run-evals.mjs", "secret-scan.mjs"]) {
    copyFileSync(new URL(name, import.meta.url), join(root, "evals", name));
  }
  assert.equal(spawnSync("git", ["init", "-q"], { cwd: root }).status, 0);
  writeCase(root, "parent-message", quality);
  writeCase(root, "privacy-risk", privacy);
  return root;
}

function run(root, entry, ...args) {
  const result = spawnSync(process.execPath, ["evals/" + entry, ...args], {
    cwd: root, encoding: "utf8", timeout: 10000,
  });
  assert.ifError(result.error);
  return result;
}

const entries = ["secret-scan.mjs", "run-evals.mjs"];

test("clean fixtures pass both entry points", (t) => {
  const root = fixture(t);
  for (const entry of entries) assert.equal(run(root, entry).status, 0);
});

test("both scan entry points fail on a synthetic match without logging its value", (t) => {
  const root = fixture(t);
  const sample = "sk" + "-" + "SyntheticFixtureOnly123456";
  writeFileSync(join(root, "sample.jsonl"), "\n" + JSON.stringify({ value: sample }) + "\n");
  for (const entry of entries) {
    const result = run(root, entry);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /"sample\.jsonl":2: openai-key-like/);
    assert.ok(!(result.stdout + result.stderr).includes(sample));
  }
});

test("both scan entry points fail on a missing tracked file", (t) => {
  const root = fixture(t);
  const lost = join(root, "missing.ts");
  writeFileSync(lost, "// synthetic\n");
  assert.equal(spawnSync("git", ["add", "missing.ts"], { cwd: root }).status, 0);
  rmSync(lost);
  for (const entry of entries) {
    const result = run(root, entry);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /"missing\.ts": read-error/);
  }
});

for (const [label, expect] of Object.entries({
  missing: Object.fromEntries(Object.entries(quality).filter(([k]) => k !== "clarity")),
  nullMetric: { ...quality, clarity: null },
  stringMetric: { ...quality, clarity: "2" },
  negativeMetric: { ...quality, clarity: -1 },
  tooHigh: { ...quality, clarity: 3 },
  fractional: { ...quality, clarity: 1.5 },
  nullExpect: null,
})) {
  test("parent-message rejects " + label, (t) => {
    const root = fixture(t);
    writeCase(root, "parent-message", expect);
    assert.equal(run(root, "run-evals.mjs", "--set=parent-message").status, 1);
  });
}

for (const [label, expect] of Object.entries({
  missing: Object.fromEntries(Object.entries(privacy).filter(([k]) => k !== "line_id")),
  nullFlag: { ...privacy, line_id: null },
  numericFlag: { ...privacy, line_id: 0 },
  stringFlag: { ...privacy, line_id: "false" },
})) {
  test("privacy-risk rejects " + label, (t) => {
    const root = fixture(t);
    writeCase(root, "privacy-risk", expect);
    assert.equal(run(root, "run-evals.mjs", "--set=privacy-risk").status, 1);
  });
}
