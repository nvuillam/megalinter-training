# Instructions for coding agents

## Check your work with MegaLinter before committing

Stage your changes, then run this from the repository root:

```shell
pre-commit run
```

It runs MegaLinter on the staged files, without Docker, and applies the fixes it can.
Review those fixes, stage them and run it again until it passes. Then commit.

If the command or a linter is missing, follow
[Lint before you commit](README.md#lint-before-you-commit). If you still can't run the
check, say so instead of reporting your work as checked.

The local run covers only the linters listed in `NATIVE_LINTERS` in `.mega-linter.yml`.
CI runs every active linter, so a local pass doesn't guarantee a CI pass.

## Use the MegaLinter skills

Start with the `megalinter` skill to check or fix lint errors. The skills are in
`.agents/skills/`, with a copy for Claude Code in `.claude/skills/`. Don't edit them by
hand. Update both copies with:

```shell
npx skills update megalinter megalinter-setup megalinter-check megalinter-fix -p -y
```

## Never disable a rule without a reason

Fix the finding first. A disabled rule or linter, an ignored path, an inline suppression
or a raised error threshold all need a reason, written in a comment next to it. If the
file format accepts no comments, write the reason in `.mega-linter.yml`.
