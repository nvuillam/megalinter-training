---
id: lab-1-5
title: "Lab 1.5 - Every agent on the team uses MegaLinter"
description: "Tell every coding agent to check its own work with MegaLinter, and commit the MegaLinter skills for the whole team."
level: 1
lab: 5
lang: en
depends_on:
  variables: []
  runner_options: []
  skills: [megalinter, megalinter-check, megalinter-fix, megalinter-setup]
  linters: []
  reporters: []
  ci: []
  docs: [install-agent-skills, agent-plugins, agentic-engineering]
  hooks: []
screenshots:
  - annotated/agent/1-5-agents
  - annotated/agent/1-5-question
  - annotated/agent/1-5-skills
---

# Lab 1.5 - Every agent on the team uses MegaLinter

MegaLinter now runs on your machine and in CI, but only you know it. This lab writes it where every agent
looks: the repository itself.

## The situation

Aiko uses Codex, Tomás uses Copilot, Ravi uses Cursor. Their agents write code that fails MegaLinter in
CI, because nothing tells them to check first: a red check, a new prompt, another ten minutes. Maya: "Make
the repository teach the agents."

## Before you start

- Lab 1.4 is done: the MegaLinter setup is merged on `main`

## Steps

### 1. Write the agent instructions

Goal: every agent checks its work before it says it is done.

#### Do

1. Send:

    ```text title="Ask your agent"
    Add to AGENTS.md: check your work with MegaLinter on this machine before saying it
    is done, and never disable a rule without asking me.
    ```

#### Why

Most coding agents read `AGENTS.md` at the start of every session. `CLAUDE.md` and `GEMINI.md` already
point to it, so two rules in one file reach every agent of the team:

- **Check before saying it is done**: the agent finds and fixes its own mistakes, while it still knows why
  it wrote the code
- **Never disable a rule without asking**: the quickest way to a green check is to turn the check off.
  That decision stays yours

#### You should now see

`AGENTS.md` with the two new rules: check with MegaLinter **(1)**, never disable a rule without asking
**(2)**. The agent sums them up **(3)**. `CLAUDE.md` still points to `AGENTS.md` **(4)**: nothing to copy.

![VS Code shows AGENTS.md with its two new rules, beside the agent's summary and the CLAUDE.md pointer](../../_assets/annotated/agent/1-5-agents.png)

### 2. Share the skills with the repository

Goal: every agent knows how to use MegaLinter, even without the plugin.

#### Do

1. Send:

    ```text title="Ask your agent"
    Commit the MegaLinter skills for every agent of the team
    (https://megalinter.io/latest/install-agent-skills/), and open a pull request with
    AGENTS.md. Tell me when it is green.
    ```

2. The agent may ask you before it adds an exception, for example on the lock file of the skills: that is
   your second rule at work **(5)**. Accept when the exception covers one file or one folder, with a reason.

    ![Claude Code asks before it excludes one file from a security linter, with its reason](../../_assets/annotated/agent/1-5-question.png)

3. When it is green, read the MegaLinter comment and merge the pull request, then tell your agent:

    ```text title="Ask your agent"
    I merged the pull request: go back to an up to date main.
    ```

#### Why

`AGENTS.md` says when to use MegaLinter, the skills say how. A skill committed in the repository travels
with it: a teammate who clones Patchwork gets the skills of the version the team agreed on. Claude Code
can also enable a plugin for a project in its committed `.claude/settings.json`.

#### You should now see

The skills in the repository (for example `.agents/skills/megalinter-check/SKILL.md`), or the plugin
enabled in `.claude/settings.json`, and the pull request merged. MegaLinter should not lint nor fix these
copied files: the agent excludes their folders with a reason in `.mega-linter.yml` **(6)**, and points
out this decision for you to review **(7)**:

![VS Code shows the exclusion of the committed skills in .mega-linter.yml, beside the agent's explanation of this exception](../../_assets/annotated/agent/1-5-skills.png)

## If it goes wrong

- **MegaLinter lints the committed skills**: they are Markdown and follow the MegaLinter rules; if a
  linter disagrees with them, exclude the skills folder with a reason
- **Your agent lists each skill twice**: you have the plugin and the committed skills. Both work. To keep
  one, uninstall the plugin on your machine: the repository now holds the skills
- **The agent writes the rules in `CLAUDE.md` or `GEMINI.md`**: ask it to move them to `AGENTS.md`, the only
  file every agent reads

## Check your work

```text title="Ask your agent"
Check my work on Lab 1.5 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 1.5
```

## Go deeper

- [MegaLinter for coding agents](https://megalinter.io/latest/agentic-engineering/)
- [Install the skills](https://megalinter.io/latest/install-agent-skills/)
