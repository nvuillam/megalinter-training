import { execFileSync } from "node:child_process";
import { GitHub, parseRepoUrl } from "../lib/github.mjs";
import { readUniverse } from "../lib/util.mjs";

export function git(args, options = {}) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...options }).trim();
}

export function hasTool(tool, args = ["--version"]) {
  try {
    execFileSync(tool, args, { stdio: "ignore", shell: process.platform === "win32" });
    return true;
  } catch {
    return false;
  }
}

export async function learner() {
  const gh = new GitHub();
  if (!gh.token) {
    throw new Error("The GitHub CLI is not signed in. Run: gh auth login");
  }
  const user = await gh.request("/user", { allow404: false });
  return { gh, login: user.login, universe: readUniverse() };
}

// The clone the CLI runs in must be the learner's fork of the course
export function forkFromCwd(universe) {
  let url;
  try {
    url = git(["remote", "get-url", "origin"]);
  } catch {
    return null;
  }
  const parsed = parseRepoUrl(url.replace(/^git@github\.com:/, "https://github.com/"));
  const expected = universe.repos.find((repo) => repo.id === "patchwork").name;
  return parsed && parsed.name === expected ? parsed : null;
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
