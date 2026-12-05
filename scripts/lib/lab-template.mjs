export const LAB_FRONT_MATTER_KEYS = ["id", "title", "description", "level", "lab", "lang", "depends_on"];

export const DEPENDS_ON_KEYS = ["variables", "runner_options", "skills", "linters", "reporters", "ci", "docs", "hooks"];

// Level-2 headings of a lab, in order. A capstone adds its "You finished" heading before "If it goes wrong".
export const LAB_SECTIONS = ["The situation", "Before you start", "Steps", "If it goes wrong", "Check your work", "Go deeper"];

export const OPTIONAL_SECTION = /^You finished /;

export const STEP_HEADING = /^\d+\. \S/;

export const STEP_REQUIRED = ["Do", "You should now see"];

export const STEP_ALLOWED = ["Do", "Why", "You should now see"];

export const FORBIDDEN_PRODUCT_NAMES = /\bOX[ .-]?(Radar|VibeSec|Code|Cloud|AINAPP|Agentic Pentester)\b/i;

export function headings(body) {
  const out = [];
  let fence = false;
  for (const [index, line] of body.split("\n").entries()) {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence;
      continue;
    }
    if (fence) {
      continue;
    }
    const match = /^(#{1,6}) (.+?)\s*$/.exec(line);
    if (match) {
      out.push({ level: match[1].length, text: match[2], line: index + 1 });
    }
  }
  return out;
}

export function fences(body) {
  const out = [];
  let open = null;
  for (const [index, line] of body.split("\n").entries()) {
    const match = /^(\s*)(```+|~~~+)(.*)$/.exec(line);
    if (!match) {
      open?.content.push(line);
      continue;
    }
    if (open === null) {
      open = { indent: match[1].length, info: match[3].trim(), line: index + 1, content: [] };
    } else {
      out.push(open);
      open = null;
    }
  }
  return out;
}
