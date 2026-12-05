#!/usr/bin/env node
// Publishes the start states that learners fork from (practice/start-level-1) as branches of the course
// repository. A new commit is added on top of the branch when its content changed: the branch only
// moves forward, so learners' forks never see rewritten history.
// Usage: node scripts/build/start-branches.mjs [--push] [--remote origin]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeState } from "./seeds.mjs";
import { ROOT, isMain, parseArgs, readUniverse } from "../lib/util.mjs";

const AUTHOR = ["-c", "user.name=Patchwork team (fictional)", "-c", "user.email=patchwork@example.invalid"];

function git(args, options = {}) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], ...options }).trim();
}

export function publishStartBranches({ push = false, remote = "origin" } = {}) {
  const universe = readUniverse();
  for (const state of universe.startStates.filter((s) => s.branch)) {
    const work = fs.mkdtempSync(path.join(os.tmpdir(), `start-${state.id}-`));
    writeState(universe, state.id, work);
    const tree = execFileSync("git", ["rev-parse", "HEAD^{tree}"], { cwd: work, encoding: "utf8" }).trim();
    // Brings the tree object of the temporary repository into the course repository
    execFileSync("git", ["fetch", "-q", work, "HEAD"], { cwd: ROOT });
    let parent = null;
    try {
      git(["fetch", "-q", remote, `refs/heads/${state.branch}`]);
      parent = git(["rev-parse", "FETCH_HEAD"]);
    } catch {
      parent = null;
    }
    if (parent && git(["rev-parse", `${parent}^{tree}`]) === tree) {
      console.log(`${state.branch}: up to date`);
      fs.rmSync(work, { recursive: true, force: true });
      continue;
    }
    const message = parent ? `Update the start state of ${state.id}` : `Start state of ${state.id}`;
    const commit = git([...AUTHOR, "commit-tree", tree, ...(parent ? ["-p", parent] : []), "-m", message]);
    if (push) {
      git(["push", remote, `${commit}:refs/heads/${state.branch}`]);
      console.log(`${state.branch}: pushed ${commit}`);
    } else {
      console.log(`${state.branch}: would push ${commit} (run with --push)`);
    }
    fs.rmSync(work, { recursive: true, force: true });
  }
}

if (isMain(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  publishStartBranches({ push: Boolean(args.push), remote: args.remote || "origin" });
}
