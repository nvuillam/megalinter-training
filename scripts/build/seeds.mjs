#!/usr/bin/env node
// The seeded issues are the problems the practice code must keep showing: each one is a lab step.
// write  --state <id> --out <dir>        writes the start state of a practice repository, as a git repository
// assert --state <id> --report <json>    checks every seed of that state in a MegaLinter JSON report
//                                        (JSON_REPORTER and SARIF_REPORTER on), writes a summary table
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { copyLayer, fail, isMain, parseArgs, readUniverse } from "../lib/util.mjs";

export function writeState(universe, stateId, out) {
  const state = universe.startStates.find((s) => s.id === stateId);
  if (!state) throw new Error(`Unknown state ${stateId}`);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (const layer of state.layers) copyLayer(layer, out);
  const git = (args) => execFileSync("git", args, { cwd: out, stdio: "pipe" });
  git(["init", "-q", "-b", "main"]);
  git(["add", "--all"]);
  git(["-c", "user.name=Patchwork team (fictional)", "-c", "user.email=patchwork@example.invalid", "commit", "-q", "-m", `Start state ${stateId}`]);
  return state;
}

function ruleMatches(seed, finding) {
  const pattern = new RegExp(seed.rule, "i");
  return pattern.test(finding.rule || "") || pattern.test(finding.message || "");
}

export function assertSeeds(universe, stateId, report) {
  const linters = new Map((report.linters || []).map((linter) => [linter.name, linter]));
  const results = [];
  for (const seed of universe.seededIssues.filter((s) => s.state === stateId)) {
    const linter = linters.get(seed.linter);
    if (!linter || linter.is_active === false) {
      results.push({ seed, ok: false, detail: "the linter did not run" });
      continue;
    }
    if (!Array.isArray(linter.findings)) {
      const failed = linter.status !== "success" || (linter.number_errors || 0) + (linter.total_number_warnings || 0) > 0;
      results.push({ seed, ok: failed, detail: failed ? "reported problems (no SARIF findings to match the rule)" : "no problem reported" });
      continue;
    }
    const inFile = linter.findings.filter((f) => (f.file || "").replace(/^\.?\//, "").endsWith(seed.file));
    const matched = inFile.find((f) => ruleMatches(seed, f));
    results.push({
      seed,
      ok: Boolean(matched),
      detail: matched
        ? `${matched.rule || "finding"} line ${matched.line ?? "?"}`
        : inFile.length > 0
          ? `${inFile.length} finding(s) in the file, none matching /${seed.rule}/: ${[...new Set(inFile.map((f) => f.rule))].join(", ")}`
          : "no finding in the file",
    });
  }
  return results;
}

export function summary(stateId, results) {
  const lines = [
    `### Seeds of ${stateId}: ${results.filter((r) => r.ok).length}/${results.length} fire`,
    "",
    "| Seed | Linter | File | Lab | Result |",
    "|:--|:--|:--|:--|:--|",
    ...results.map((r) => `| ${r.seed.id} | ${r.seed.linter} | ${r.seed.file} | ${r.seed.lab} | ${r.ok ? "✅" : "❌"} ${r.detail.replace(/\|/g, "\\|")} |`),
  ];
  return lines.join("\n");
}

if (isMain(import.meta.url)) {
  const [command] = process.argv.slice(2);
  const args = parseArgs(process.argv.slice(3));
  const universe = readUniverse();
  if (command === "write") {
    writeState(universe, args.state, path.resolve(args.out));
    console.log(`Wrote ${args.state} in ${args.out}`);
  } else if (command === "assert") {
    const report = JSON.parse(fs.readFileSync(args.report, "utf8"));
    const results = assertSeeds(universe, args.state, report);
    const text = summary(args.state, results);
    console.log(text);
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n\n`);
    if (results.some((r) => !r.ok)) process.exit(1);
  } else {
    fail("Usage: seeds.mjs write --state <id> --out <dir> | assert --state <id> --report <mega-linter-report.json>");
  }
}
