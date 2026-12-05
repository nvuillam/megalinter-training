# Working on the MegaLinter training

This repository holds the course, not MegaLinter. The maintainer skills (`training-impact`,
`training-update`, `training-publish`, `training-feedback`, and the `e2e` skill with its `training`
scenario) live in the [megalinter repository](https://github.com/oxsecurity/megalinter), in
`.claude/skills/`: load them from a megalinter clone placed next to this one.

## Layout

- `labs/en/` is the reference text; `labs/fr/` and `labs/es/` mirror it, file for file
- `training-universe.json`: course facts, story, levels and labs (titles, descriptions, times), start
  states, teammates' pull requests and the seeded issues of the practice code
- `scripts/start-states/`: the practice code, in layers. Its problems are deliberate: never fix them
  outside a change to a seeded issue
- `scripts/training.mjs`: the course command learners' agents run (`init`, `check`, `status`, `teammate`,
  `scaffold`, `claim`)
- `scripts/verify/`: the audit rules (one per lab, outcomes only) and the template and link checks
- `scripts/build/`: the manifest read by MegaLinter's `training_impact.py`, the site, the seeds check, the
  start branches, the blocks of the MegaLinter documentation
- `scripts/i18n/`, `scripts/badges/`: translations, badge claims

## Rules

- Labs are agent-only: prompts and clicks. Commands appear only in "Under the hood" blocks, and in Lab 1.1
- A lab follows the template that `scripts/verify/check-lab-template.mjs` enforces
- The story uses only public facts about OX Security and **no OX product name**
- After editing a lab: `npm run check && npm test`. After editing an English page, update the
  translations, then `node scripts/i18n/stamp-source-rev.mjs <files>`
- After editing `training-universe.json` or a lab's front matter: `node scripts/build/universe.mjs` and
  commit `training-manifest.json`
- A rule of `scripts/verify/rules.mjs` changes: run `node scripts/badges/reaudit.mjs`
- No AI attribution in commits or pull requests
