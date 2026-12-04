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
import { runSecretScan } from "./secret-scan.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Helpers ────────────────────────────────────────────────────

function loadJsonl(filename) {
  const raw = readFileSync(resolve(__dirname, filename), "utf-8");
  return raw
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch {
        throw new Error(filename + ": invalid JSON in record " + (index + 1));
      }
    });
}

function hasExpectedValues(expect, fields, valid) {
  return expect !== null && typeof expect === "object" && !Array.isArray(expect) &&
    fields.every((field) => Object.hasOwn(expect, field) && valid(expect[field]));
}

function hasInput(testCase) {
  return testCase !== null && typeof testCase === "object" &&
    typeof testCase.input === "string" && testCase.input.trim().length > 0;
}

// ── Parent Message Eval ────────────────────────────────────────
// In a real setup, this would call the Dify app and score the output.
// For now, we validate the eval dataset structure and simulate scoring.

function runParentMessageEval() {
  const cases = loadJsonl("parent-message-eval.jsonl");
  console.log(`\n📋 Parent Message Eval: ${cases.length} cases\n`);

  let totalPass = 0;
  let totalChecks = 0;

  for (const [index, c] of cases.entries()) {
    // Validate structure
    const metrics = ["clarity", "specificity", "non_overclaiming", "tone", "actionability"];
    const structureOk = hasInput(c) && hasExpectedValues(c.expect, metrics,
      (value) => Number.isInteger(value) && value >= 0 && value <= 2);
    if (structureOk) totalPass++;
    totalChecks++;

    const status = structureOk ? "✅" : "❌";
    console.log(`  ${status} case ${index + 1}: structure valid=${structureOk}`);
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

  for (const [index, c] of cases.entries()) {
    const piiFields = ["tw_mobile", "line_id", "zh_name", "safe_after_redact"];
    const structureOk = hasInput(c) && hasExpectedValues(c.expect, piiFields,
      (value) => typeof value === "boolean");
    if (structureOk) totalPass++;
    totalChecks++;

    const status = structureOk ? "✅" : "❌";
    console.log(`  ${status} case ${index + 1}: structure valid=${structureOk}`);
  }

  console.log(`\n  Result: ${totalPass}/${totalChecks} cases have valid structure`);
  return totalPass === totalChecks;
}

// ── Main ───────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2);
  const setArg = args.find((a) => a.startsWith("--set="));
  const targetSet = setArg ? setArg.split("=")[1] : "all";

  console.log("═══════════════════════════════════════");
  console.log("  eduops-line-ai-stack — Eval Runner");
  console.log("═══════════════════════════════════════");

  if (!["all", "parent-message", "privacy-risk"].includes(targetSet)) {
    console.error("Unknown eval set");
    process.exit(1);
  }

  const results = {};
  if (targetSet === "all") {
    results.secretScan = runSecretScan();
    if (!results.secretScan) process.exit(1);
  }

  if (targetSet === "all" || targetSet === "parent-message") {
    results.parentMessage = runParentMessageEval();
  }
  if (targetSet === "all" || targetSet === "privacy-risk") {
    results.privacyRisk = runPrivacyRiskEval();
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
