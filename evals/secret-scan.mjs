#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const extensions = new Set([".mjs", ".js", ".ts", ".json", ".jsonl", ".yml", ".yaml"]);
const pattern = /sk-[A-Za-z0-9]{20,}/;
const defaultRoot = fileURLToPath(new URL("../", import.meta.url));

export function runSecretScan(root = defaultRoot) {
  let paths;
  try {
    paths = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split("\0");
  } catch {
    console.error("Secret scan could not list repository files");
    return false;
  }

  let ok = true;
  for (const path of new Set(paths)) {
    if (!extensions.has(extname(path).toLowerCase())) continue;
    let contents;
    try {
      const fullPath = resolve(root, path);
      if (!lstatSync(fullPath).isFile()) throw new Error();
      contents = readFileSync(fullPath, "utf8");
    } catch {
      console.error(JSON.stringify(path) + ": read-error");
      ok = false;
      continue;
    }
    for (const [index, line] of contents.split(/\r?\n/).entries()) {
      if (!pattern.test(line)) continue;
      console.error(JSON.stringify(path) + ":" + (index + 1) + ": openai-key-like");
      ok = false;
    }
  }
  if (ok) console.log("Secret scan passed (selected repository file types)");
  return ok;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = runSecretScan() ? 0 : 1;
}
