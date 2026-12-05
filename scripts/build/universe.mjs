#!/usr/bin/env node
// Validates the English labs against training-universe.json and writes training-manifest.json:
// the labs, the reverse index (what each lab depends on in MegaLinter) and the seeded issues.
// The megalinter repository reads that manifest in .automation/training_impact.py.
// --check: fails when the committed manifest is not the one the sources produce.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DEPENDS_ON_KEYS, FORBIDDEN_PRODUCT_NAMES, LAB_FRONT_MATTER_KEYS } from "../lib/lab-template.mjs";
import { ROOT, allLabs, isMain, labFilePath, listFiles, parseArgs, readUniverse, splitFrontMatter, toPosix } from "../lib/util.mjs";

export function sourceHash(text) {
  return crypto.createHash("sha256").update(text.replace(/\r\n/g, "\n")).digest("hex").slice(0, 12);
}

export function buildManifest(universe = readUniverse()) {
  const errors = [];
  const labs = [];
  const reverseIndex = Object.fromEntries(DEPENDS_ON_KEYS.map((key) => [key, {}]));
  const add = (category, value, labId) => {
    const index = reverseIndex[category];
    index[value] = [...new Set([...(index[value] || []), labId])];
  };

  for (const lab of allLabs(universe)) {
    const file = labFilePath("en", lab);
    if (!fs.existsSync(file)) {
      errors.push(`${lab.number}: missing labs/en/${lab.file}`);
      continue;
    }
    const text = fs.readFileSync(file, "utf8");
    const { data } = splitFrontMatter(text);
    for (const key of LAB_FRONT_MATTER_KEYS) {
      if (!(key in data)) {
        errors.push(`labs/en/${lab.file}: front matter lacks "${key}"`);
      }
    }
    const expectedTitle = `Lab ${lab.number} - ${lab.title}`;
    if (data.id !== lab.id) errors.push(`labs/en/${lab.file}: id is "${data.id}", expected "${lab.id}"`);
    if (data.title !== expectedTitle) errors.push(`labs/en/${lab.file}: title is "${data.title}", expected "${expectedTitle}"`);
    if (data.description !== lab.description) errors.push(`labs/en/${lab.file}: description differs from training-universe.json`);
    if (data.level !== lab.level || data.lab !== lab.lab) errors.push(`labs/en/${lab.file}: level/lab do not match ${lab.number}`);
    if (data.lang !== "en") errors.push(`labs/en/${lab.file}: lang must be "en"`);

    const dependsOn = data.depends_on || {};
    for (const key of DEPENDS_ON_KEYS) {
      if (!Array.isArray(dependsOn[key])) {
        errors.push(`labs/en/${lab.file}: depends_on.${key} must be a list`);
        continue;
      }
      for (const value of dependsOn[key]) {
        add(key, String(value), lab.id);
      }
    }

    const translations = {};
    for (const locale of universe.course.locales.filter((l) => l !== universe.course.defaultLocale)) {
      const translated = labFilePath(locale, lab);
      if (!fs.existsSync(translated)) {
        translations[locale] = { file: `labs/${locale}/${lab.file}`, status: "missing" };
        continue;
      }
      const sourceRev = splitFrontMatter(fs.readFileSync(translated, "utf8")).data.source_rev;
      translations[locale] = {
        file: `labs/${locale}/${lab.file}`,
        status: sourceRev === sourceHash(text) ? "current" : "stale",
      };
    }

    labs.push({
      id: lab.id,
      number: lab.number,
      level: lab.level,
      title: lab.title,
      time: lab.time,
      file: `labs/en/${lab.file}`,
      depends_on: Object.fromEntries(DEPENDS_ON_KEYS.map((key) => [key, dependsOn[key] || []])),
      translations,
    });
  }

  const labIds = new Set(labs.map((lab) => lab.id));
  const states = new Map(universe.startStates.map((state) => [state.id, state]));
  const seeds = [];
  for (const seed of universe.seededIssues) {
    const labId = `lab-${String(seed.lab).replace(".", "-")}`;
    if (!labIds.has(labId)) errors.push(`seed ${seed.id}: unknown lab ${seed.lab}`);
    const state = states.get(seed.state);
    if (!state) {
      errors.push(`seed ${seed.id}: unknown state ${seed.state}`);
      continue;
    }
    const found = state.layers.some((layer) =>
      fs.existsSync(path.join(ROOT, "scripts", "start-states", ...layer.split("/"), "files", ...seed.file.split("/"))),
    );
    if (!found) errors.push(`seed ${seed.id}: ${seed.file} is in no layer of ${seed.state}`);
    if (!["fix", "justify", "exclude"].includes(seed.kind)) errors.push(`seed ${seed.id}: unknown kind ${seed.kind}`);
    add("linters", seed.linter, labId);
    seeds.push({ id: seed.id, linter: seed.linter, file: seed.file, rule: seed.rule, kind: seed.kind, state: seed.state, labs: [labId] });
  }

  for (const file of [
    ...listFiles(path.join(ROOT, "labs"), (f) => f.endsWith(".md")),
    ...listFiles(path.join(ROOT, "scripts", "start-states")),
    path.join(ROOT, "training-universe.json"),
    path.join(ROOT, "README.md"),
  ]) {
    if (!fs.existsSync(file)) continue;
    const match = FORBIDDEN_PRODUCT_NAMES.exec(fs.readFileSync(file, "utf8"));
    if (match) errors.push(`${toPosix(path.relative(ROOT, file))}: names the OX product "${match[0]}"; the course uses no OX product name`);
  }

  for (const category of Object.keys(reverseIndex)) {
    reverseIndex[category] = Object.fromEntries(Object.entries(reverseIndex[category]).sort(([a], [b]) => a.localeCompare(b)));
  }

  const manifest = {
    course: {
      repo: universe.course.repo,
      site: universe.course.site,
      megalinterVersion: universe.course.megalinterVersion,
      megalinterRef: universe.course.megalinterRef,
      locales: universe.course.locales,
    },
    labs,
    reverseIndex,
    seeds,
  };
  return { manifest, errors };
}

if (isMain(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  const { manifest, errors } = buildManifest();
  if (errors.length > 0) {
    console.error(errors.map((error) => `::error::${error}`).join("\n"));
    process.exit(1);
  }
  const target = path.join(ROOT, "training-manifest.json");
  const content = `${JSON.stringify(manifest, null, 2)}\n`;
  if (args.check) {
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8").replace(/\r\n/g, "\n") : "";
    if (current !== content) {
      console.error("::error::training-manifest.json is outdated: run node scripts/build/universe.mjs and commit it");
      process.exit(1);
    }
    console.log(`training-manifest.json is up to date (${manifest.labs.length} labs, ${manifest.seeds.length} seeds)`);
  } else {
    fs.writeFileSync(target, content);
    console.log(`Wrote training-manifest.json (${manifest.labs.length} labs, ${manifest.seeds.length} seeds)`);
  }
}
