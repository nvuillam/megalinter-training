#!/usr/bin/env node
// Builds the course site: one Zensical build per locale (English at the root, the others under
// /<locale>/), with the generated parts: level pages, the levels table of the home page, the badge
// holders, the holder pages, the badge images and the notice on translations older than English.
// Usage: node scripts/build/site.mjs [--zensical <command>] [--out site]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { badgeSvg } from "../badges/badge-svg.mjs";
import { translationStatus } from "../i18n/check-translations.mjs";
import { ROOT, isMain, listFiles, parseArgs, readUniverse, splitFrontMatter, toPosix } from "../lib/util.mjs";

const WORK = path.join(ROOT, ".site-src");

export function readRecords() {
  const folder = path.join(ROOT, "badges");
  return listFiles(folder, (f) => f.endsWith(".json")).map((file) => JSON.parse(fs.readFileSync(file, "utf8")));
}

function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function pageTitle(file) {
  return splitFrontMatter(fs.readFileSync(file, "utf8")).data.title;
}

function levelPage(universe, level, locale, t, docs) {
  const rows = level.labs.map((lab) => {
    const file = path.join(docs, level.slug, `${lab.slug}.md`);
    return `| [${pageTitle(file)}](${lab.slug}.md) | ${lab.time} ${t.minutes} |`;
  });
  return [
    "---",
    `title: "${t.level} ${level.level} - ${t.levels[level.level]}"`,
    "---",
    "",
    `# ${t.level} ${level.level} - ${t.levels[level.level]}`,
    "",
    `${t.duration}: ${t.durations[level.level]} · ${t.badge}: **${level.badge}**`,
    "",
    `![${level.badge}](../assets/badges/level-${level.level}.svg){ width="120" }`,
    "",
    `| ${t.lab} | ${t.time} |`,
    "|:--|:--|",
    ...rows,
    "",
  ].join("\n");
}

function levelsTable(universe, t) {
  return [
    `| ${t.level} | ${t.labs} | ${t.duration} | ${t.badge} |`,
    "|:--|:--|:--|:--|",
    ...universe.levels.map(
      (level) =>
        `| [${level.level} - ${t.levels[level.level]}](${level.slug}/index.md) | ${level.labs.length} | ${t.durations[level.level]} | ${level.badge} |`,
    ),
  ].join("\n");
}

function holdersTable(universe, records, t) {
  const rows = [];
  for (const record of records) {
    for (const [level, award] of Object.entries(record.levels || {})) {
      rows.push({ login: record.login, level: Number(level), date: award.date });
    }
  }
  rows.sort((a, b) => b.date.localeCompare(a.date) || a.login.localeCompare(b.login));
  if (rows.length === 0) return t.holders_none;
  const badgeOf = (level) => universe.levels.find((l) => l.level === level).badge;
  return [
    `| ${t.holders_columns.join(" | ")} |`,
    "|:--|:--|:--|",
    ...rows.map((row) => `| [${row.login}](holders/${row.login}.md) | ${badgeOf(row.level)} | ${row.date} |`),
  ].join("\n");
}

export function linkedinUrl(universe, record, level, award) {
  const badge = universe.levels.find((l) => l.level === level).badge;
  const [year, month] = award.date.split("-");
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: badge,
    organizationName: universe.course.issuer,
    issueYear: year,
    issueMonth: String(Number(month)),
    certUrl: `${universe.course.site}holders/${record.login}/`,
    certId: `${record.login}-level-${level}`,
  });
  return `https://www.linkedin.com/profile/add?${params}`;
}

function holderPage(universe, record, t) {
  const parts = ["---", `title: "${record.login}"`, "---", "", `# ${record.login}`, ""];
  for (const [levelKey, award] of Object.entries(record.levels || {}).sort()) {
    const level = Number(levelKey);
    const badge = universe.levels.find((l) => l.level === level).badge;
    parts.push(
      `## ${format(t.holder_title, { badge })}`,
      "",
      `![${badge}](../assets/badges/level-${level}.svg){ width="120" }`,
      "",
      format(t.holder_text, { login: record.login, badge, date: award.date }),
      "",
      `[${t.holder_audit}](${award.audit}) · [${t.holder_linkedin}](${linkedinUrl(universe, record, level, award)})`,
      "",
    );
  }
  return parts.join("\n");
}

function staleNotice(t, relative, siteUrl) {
  const english = `${siteUrl}${relative.replace(/\.md$/, "/").replace(/(^|\/)index\/$/, "$1")}`;
  return `!!! note\n    ${t.stale} [${t.read_english}](${english})\n\n`;
}

export function prepareLocale(universe, siteConfig, locale, records, stale) {
  const t = siteConfig.i18n[locale];
  const source = path.join(ROOT, "labs", locale);
  const root = path.join(WORK, locale);
  const docs = path.join(root, "docs");
  fs.rmSync(root, { recursive: true, force: true });
  for (const file of listFiles(source, (f) => f.endsWith(".md"))) {
    const relative = toPosix(path.relative(source, file));
    const target = path.join(docs, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    let text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    if (stale.has(`labs/${locale}/${relative}`)) {
      const end = text.indexOf("\n---\n", 4) + 5;
      const h1 = text.indexOf("\n", text.indexOf("# ", end)) + 1;
      text = `${text.slice(0, h1)}\n${staleNotice(t, relative, siteConfig.site_url)}${text.slice(h1)}`;
    }
    text = text.replace("<!-- levels-table -->", levelsTable(universe, t)).replace("<!-- badge-holders -->", holdersTable(universe, records, t));
    fs.writeFileSync(target, text);
  }
  for (const level of universe.levels) {
    fs.writeFileSync(path.join(docs, level.slug, "index.md"), levelPage(universe, level, locale, t, docs));
  }
  fs.mkdirSync(path.join(docs, "holders"), { recursive: true });
  for (const record of records) {
    fs.writeFileSync(path.join(docs, "holders", `${record.login}.md`), holderPage(universe, record, t));
  }
  fs.mkdirSync(path.join(docs, "assets", "badges"), { recursive: true });
  for (const level of universe.levels) {
    fs.writeFileSync(path.join(docs, "assets", "badges", `level-${level.level}.svg`), badgeSvg(level.level, level.badge, universe.course.issuer));
  }

  const { i18n, ...base } = siteConfig;
  const localeUrl = (l) => (l === universe.course.defaultLocale ? siteConfig.site_url : `${siteConfig.site_url}${l}/`);
  const config = {
    ...base,
    site_url: localeUrl(locale),
    docs_dir: "docs",
    site_dir: "site",
    edit_uri: `${base.edit_uri}${locale}/`,
    theme: { ...base.theme, language: locale, custom_dir: "overrides" },
    extra: {
      ...base.extra,
      comments_title: t.comments,
      alternate: universe.course.locales.map((l) => ({ name: siteConfig.i18n[l].language_name, link: localeUrl(l), lang: l })),
    },
    nav: [
      "index.md",
      ...universe.levels.map((level) => ({
        [`${level.level} - ${t.levels[level.level]}`]: [`${level.slug}/index.md`, ...level.labs.map((lab) => `${level.slug}/${lab.slug}.md`)],
      })),
      "badges.md",
      "help.md",
    ],
  };
  fs.cpSync(path.join(ROOT, "site-theme"), path.join(root, "overrides"), { recursive: true });
  fs.writeFileSync(path.join(root, "mkdocs.yml"), YAML.stringify(config));
  return root;
}

export function buildSite({ zensical = "zensical", out = path.join(ROOT, "site"), locales } = {}) {
  const universe = readUniverse();
  const siteConfig = YAML.parse(fs.readFileSync(path.join(ROOT, "course-site.yml"), "utf8"));
  const records = readRecords();
  const stale = new Set(
    translationStatus(universe)
      .filter((s) => s.status === "stale")
      .map((s) => s.file),
  );
  fs.rmSync(out, { recursive: true, force: true });
  for (const locale of locales || universe.course.locales) {
    const root = prepareLocale(universe, siteConfig, locale, records, stale);
    const [command, ...prefix] = zensical.split(" ");
    execFileSync(command, [...prefix, "build", "--clean", "--config-file", path.join(root, "mkdocs.yml")], { stdio: "inherit", cwd: root });
    const built = path.join(root, "site");
    const pages = listFiles(built, (f) => f.endsWith(".html")).length;
    if (pages < universe.levels.reduce((sum, level) => sum + level.labs.length, 0)) {
      throw new Error(`${locale}: Zensical built ${pages} pages only`);
    }
    fs.cpSync(built, locale === universe.course.defaultLocale ? out : path.join(out, locale), { recursive: true });
    console.log(`${locale}: ${pages} pages`);
  }
}

if (isMain(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  buildSite({ zensical: args.zensical || "zensical", out: args.out ? path.resolve(args.out) : undefined, locales: args.locales?.split(",") });
}
