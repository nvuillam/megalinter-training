import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { copyLayer } from "./util.mjs";

export const START_AUTHOR = ["-c", "user.name=Patchwork team (fictional)", "-c", "user.email=patchwork@example.invalid"];

// Writes a start state as a git repository with one commit on main. The same content and modes come out of
// every system: LF line endings, and the scripts executable (Windows keeps neither)
export function writeState(universe, stateId, out) {
  const state = universe.startStates.find((s) => s.id === stateId);
  if (!state) throw new Error(`Unknown state ${stateId}`);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const files = state.layers.flatMap((layer) => copyLayer(layer, out));
  const git = (args) => execFileSync("git", ["-c", "core.autocrlf=input", "-c", "core.safecrlf=false", ...args], { cwd: out, stdio: "pipe" });
  git(["init", "-q", "-b", "main"]);
  git(["add", "--all"]);
  const scripts = [...new Set(files)].filter((file) => path.extname(file) === ".sh");
  if (scripts.length > 0) git(["update-index", "--chmod=+x", ...scripts]);
  git([...START_AUTHOR, "commit", "-q", "-m", `Start state ${stateId}`]);
  return state;
}
