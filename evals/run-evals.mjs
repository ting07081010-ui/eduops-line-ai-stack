#!/usr/bin/env node
/**
 * run-evals.mjs — Eval runner for eduops-line-ai-stack
 *
 * Runs two eval sets:
 *   1. parent-message-eval.jsonl — message quality (clarity, specificity, etc.)
 *   2. privacy-risk-eval.jsonl   — PII redaction coverage
 *
 * Usage:
 *   node run-evals.mjs
 *   node run-evals.mjs --set parent-message
 *   node run-evals.mjs --set privacy-risk
 */

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Helpers ────────────────────────────────────────────────────

function loadJsonl(filename) {
  const raw = readFileSync(resolve(__dirname, filename), "utf-8");
  return raw
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function score(actual, expected) {
  let pass = 0;
  let total = 0;
  for (const [key, expVal] of Object.entries(expected)) {
    total++;
    const actVal = actual[key];
    if (actVal === expVal) pass++;
  }
  return { pass, total };
}

// ── Parent Message Eval ────────────────────────────────────────
// In a real setup, this would call the Dify app and score the output.
// For now, we validate the eval dataset structure and simulate scoring.

function runParentMessageEval() {
  const cases = loadJsonl("parent-message-eval.jsonl");
  console.log(`\n📋 Parent Message Eval: ${cases.length} cases\n`);

  let totalPass = 0;
  let totalChecks = 0;

  for (const c of cases) {
    // Validate structure
    const hasInput = typeof c.input === "string" && c.input.length > 0;
    const hasExpect = c.expect && typeof c.expect === "object";
    const metrics = ["clarity", "specificity", "non_overclaiming", "tone", "actionability"];
    const hasAllMetrics = metrics.every((m) => m in (c.expect || {}));

    const structureOk = hasInput && hasExpect && hasAllMetrics;
    if (structureOk) totalPass++;
    totalChecks++;

    const status = structureOk ? "✅" : "❌";
    console.log(`  ${status} ${c.id}: structure valid=${structureOk}`);
  }

  console.log(`\n  Result: ${totalPass}/${totalChecks} cases have valid structure`);
  return totalPass === totalChecks;
}

// ── Privacy Risk Eval ──────────────────────────────────────────
// Validates that the eval dataset correctly labels PII presence.

function runPrivacyRiskEval() {
  const cases = loadJsonl("privacy-risk-eval.jsonl");
  console.log(`\n🔒 Privacy Risk Eval: ${cases.length} cases\n`);

  let totalPass = 0;
  let totalChecks = 0;

  for (const c of cases) {
    const hasInput = typeof c.input === "string" && c.input.length > 0;
    const hasExpect = c.expect && typeof c.expect === "object";
    const piiFields = ["tw_mobile", "line_id", "zh_name", "safe_after_redact"];
    const hasAllFields = piiFields.every((f) => f in (c.expect || {}));

    const structureOk = hasInput && hasExpect && hasAllFields;
    if (structureOk) totalPass++;
    totalChecks++;

    const status = structureOk ? "✅" : "❌";
    console.log(`  ${status} ${c.id}: structure valid=${structureOk}`);
  }

  console.log(`\n  Result: ${totalPass}/${totalChecks} cases have valid structure`);
  return totalPass === totalChecks;
}

// ── Secret Scan ────────────────────────────────────────────────

function runSecretScan() {
  console.log("\n🔑 Secret Scan: checking for hardcoded keys...\n");

  const exts = [".mjs", ".js", ".ts", ".json", ".yml", ".yaml"];
  const secretPattern = /sk-[A-Za-z0-9]{20,}/g;
  // Placeholder: in real CI, this scans all files in the repo
  // Here we just check that our fake data doesn't contain real secrets
  const fakeData = readFileSync(resolve(__dirname, "../data/fake/students.json"), "utf-8");
  const matches = fakeData.match(secretPattern);

  if (matches) {
    console.log(`  ❌ Found potential secrets: ${matches.join(", ")}`);
    return false;
  }
  console.log("  ✅ No hardcoded secrets found in scanned files");
  return true;
}

// ── Main ───────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2);
  const setArg = args.find((a) => a.startsWith("--set="));
  const targetSet = setArg ? setArg.split("=")[1] : "all";

  console.log("═══════════════════════════════════════");
  console.log("  eduops-line-ai-stack — Eval Runner");
  console.log("═══════════════════════════════════════");

  const results = {};

  if (targetSet === "all" || targetSet === "parent-message") {
    results.parentMessage = runParentMessageEval();
  }
  if (targetSet === "all" || targetSet === "privacy-risk") {
    results.privacyRisk = runPrivacyRiskEval();
  }
  if (targetSet === "all") {
    results.secretScan = runSecretScan();
  }

  console.log("\n═══════════════════════════════════════");
  console.log("  Summary");
  console.log("═══════════════════════════════════════");
  for (const [name, passed] of Object.entries(results)) {
    console.log(`  ${passed ? "✅" : "❌"} ${name}`);
  }

  const allPassed = Object.values(results).every(Boolean);
  console.log(`\n  Overall: ${allPassed ? "✅ ALL PASSED" : "❌ SOME FAILED"}`);
  process.exit(allPassed ? 0 : 1);
}

main();
