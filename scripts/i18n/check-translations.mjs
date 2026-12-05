#!/usr/bin/env node
// Reports the translated pages that are missing (error) or older than their English page (warning:
// a translation may lag behind an English fix for a while, the site then shows the English notice).
import fs from "node:fs";
import path from "node:path";
import { sourceHash } from "../build/universe.mjs";
import { ROOT, isMain, listFiles, readUniverse, splitFrontMatter, toPosix } from "../lib/util.mjs";

export function translationStatus(universe = readUniverse()) {
  const english = path.join(ROOT, "labs", "en");
  const result = [];
  for (const locale of universe.course.locales.filter((l) => l !== "en")) {
    for (const file of listFiles(english, (f) => f.endsWith(".md"))) {
      const relative = path.relative(english, file);
      const translated = path.join(ROOT, "labs", locale, relative);
      const target = toPosix(path.relative(ROOT, translated));
      if (!fs.existsSync(translated)) {
        result.push({ file: target, status: "missing" });
        continue;
      }
      const { data } = splitFrontMatter(fs.readFileSync(translated, "utf8"));
      const expected = sourceHash(fs.readFileSync(file, "utf8"));
      result.push({ file: target, status: data.source_rev === expected ? "current" : "stale" });
    }
  }
  return result;
}

if (isMain(import.meta.url)) {
  const status = translationStatus();
  const missing = status.filter((s) => s.status === "missing");
  for (const s of status.filter((s) => s.status === "stale")) {
    console.log(`::warning file=${s.file}::older than its English page: translate the change, then run node scripts/i18n/stamp-source-rev.mjs ${s.file}`);
  }
  for (const s of missing) console.error(`::error file=${s.file}::missing translation`);
  if (missing.length > 0) process.exit(1);
  console.log(`${status.length} translated pages, ${status.filter((s) => s.status === "current").length} current`);
}
