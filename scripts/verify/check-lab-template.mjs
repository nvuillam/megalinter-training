#!/usr/bin/env node
// Checks every English lab follows the lab template: sections in order, numbered steps with
// "Do" and "You should now see", a course check in "Check your work", prompts in "Ask your agent"
// blocks, and commands only inside "Under the hood" or in Lab 1.1.
import fs from "node:fs";
import { LAB_SECTIONS, OPTIONAL_SECTION, STEP_ALLOWED, STEP_HEADING, STEP_REQUIRED, fences, headings } from "../lib/lab-template.mjs";
import { allLabs, isMain, labFilePath, readUniverse, splitFrontMatter } from "../lib/util.mjs";

const SHELL_COMMAND = /^(npx|npm|uv|uvx|pip|git|gh|glab|docker|curl|winget|brew|pre-commit|mega-linter-runner)\b/m;

export function checkLab(lab, text, cli) {
  const errors = [];
  const { data, body } = splitFrontMatter(text);
  const all = headings(body);
  const h1 = all.filter((h) => h.level === 1);
  if (h1.length !== 1 || h1[0].text !== data.title) errors.push(`one H1 equal to the title is expected`);

  const sections = all
    .filter((h) => h.level === 2)
    .map((h) => h.text)
    .filter((t) => !OPTIONAL_SECTION.test(t));
  if (JSON.stringify(sections) !== JSON.stringify(LAB_SECTIONS)) {
    errors.push(`sections are [${sections.join(", ")}], expected [${LAB_SECTIONS.join(", ")}]`);
  }

  const stepsStart = all.findIndex((h) => h.level === 2 && h.text === "Steps");
  const stepsEnd = all.findIndex((h, i) => i > stepsStart && h.level === 2);
  const stepHeadings = all.slice(stepsStart + 1, stepsEnd < 0 ? undefined : stepsEnd);
  const steps = [];
  for (const heading of stepHeadings) {
    if (heading.level === 3) {
      if (!STEP_HEADING.test(heading.text)) errors.push(`line ${heading.line}: step "${heading.text}" must start with its number`);
      steps.push({ heading, parts: [] });
    } else if (heading.level === 4 && steps.length > 0) {
      steps.at(-1).parts.push(heading.text);
    }
  }
  if (steps.length === 0) errors.push(`"Steps" has no numbered step`);
  steps.forEach((step, index) => {
    if (!step.heading.text.startsWith(`${index + 1}. `)) errors.push(`line ${step.heading.line}: step numbered out of order`);
    for (const required of STEP_REQUIRED) {
      if (!step.parts.includes(required)) errors.push(`step "${step.heading.text}" lacks "#### ${required}"`);
    }
    for (const part of step.parts) {
      if (!STEP_ALLOWED.includes(part)) errors.push(`step "${step.heading.text}": unexpected "#### ${part}"`);
    }
    const order = step.parts.map((part) => STEP_ALLOWED.indexOf(part));
    if (order.some((value, i) => i > 0 && value < order[i - 1])) errors.push(`step "${step.heading.text}": parts out of order`);
  });

  const lines = body.split("\n");
  const checkStart = lines.findIndex((line) => line === "## Check your work");
  const checkEnd = lines.findIndex((line, i) => i > checkStart && line.startsWith("## "));
  if (!lines.slice(checkStart, checkEnd).join("\n").includes(`${cli} check`)) errors.push(`"Check your work" does not run the course check`);

  const inHood = new Set();
  let hood = false;
  lines.forEach((line, index) => {
    if (/<summary>Under the hood/.test(line)) hood = true;
    if (/<\/details>/.test(line)) hood = false;
    if (hood) inHood.add(index + 1);
  });
  for (const fence of fences(body)) {
    const title = /title="([^"]+)"/.exec(fence.info)?.[1];
    if (!title) errors.push(`line ${fence.line}: code block without a title`);
    const content = fence.content.join("\n");
    if (title === "Ask your agent" || inHood.has(fence.line) || lab.number === "1.1") continue;
    if (SHELL_COMMAND.test(content.replace(/^\s+/gm, ""))) errors.push(`line ${fence.line}: a command outside "Under the hood"; labs are agent-only`);
  }
  return errors;
}

if (isMain(import.meta.url)) {
  const universe = readUniverse();
  let count = 0;
  for (const lab of allLabs(universe)) {
    const errors = checkLab(lab, fs.readFileSync(labFilePath("en", lab), "utf8"), universe.course.cli);
    for (const error of errors) console.error(`::error file=labs/en/${lab.file}::${error}`);
    count += errors.length;
  }
  if (count > 0) process.exit(1);
  console.log("Every lab follows the template");
}
