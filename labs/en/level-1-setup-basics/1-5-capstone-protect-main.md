---
id: lab-1-5
title: "Lab 1.5 - Capstone: protect main and ship a feature green"
description: "Require the MegaLinter check on main, then ship a small feature through a green pull request."
level: 1
lab: 5
lang: en
depends_on:
  variables: []
  runner_options: [--native]
  skills: [megalinter-check, megalinter-fix]
  linters: []
  reporters: [GitHubComment]
  ci: [gitHubActions]
  docs: [install-github]
  hooks: []
---

# Lab 1.5 - Capstone: protect main and ship a feature green

A check nobody is required to pass is a suggestion. This lab makes MegaLinter a gate on `main`, then
proves it works with a real change, from request to merge.

## The situation

Maya asks for a small feature: the API should accept the number of reviewers to suggest, instead of
always three. Before writing it, you make sure no change reaches `main` without MegaLinter.

## Before you start

- Lab 1.4 is done: `main` has the MegaLinter setup and is green

## Steps

### 1. Require the MegaLinter check on main

Goal: GitHub refuses to merge a pull request whose MegaLinter check failed.

#### Do

1. In your fork, open **Settings**, then **Rules**, then **Rulesets**, and click **New ruleset**, then
   **New branch ruleset**.
2. Name it `main`, set **Enforcement status** to **Active**, and under **Target branches** add the
   default branch.
3. Tick **Require status checks to pass**, click **Add checks**, type `MegaLinter` and select it.
4. Click **Create**.

#### Why

A ruleset is how a team says "this check is the gate". It works the same for you, your teammates and
their agents. The check is found by its name, `MegaLinter`, which is the name of the job in your
workflow.

#### You should now see

**Settings**, **Rules**, **Rulesets** lists `main` as Active.

### 2. Ship the feature with your agent

Goal: a feature merged through a green pull request.

#### Do

1. Send:

    ```text title="Ask your agent"
    On a new branch, let the Patchwork API accept an optional number of reviewers to
    suggest (default 3) in handle_request and suggest_reviewers, with a test. Run the
    MegaLinter native check before committing, fix what it reports, then push and open
    a pull request. Watch the MegaLinter check with the megalinter-check skill until it
    is green.
    ```

2. When the check is green, merge the pull request.

#### Why

This is the loop you will use every day: the agent writes, the native check answers in seconds, CI
confirms with every linter, the ruleset makes sure nothing skips the last step.

#### You should now see

The pull request merged with a green **MegaLinter** check. On a red check, the **Merge pull request** button stays
grey.

## You finished Level 1

You set MegaLinter up in CI and natively with your agent, reached a green baseline without hiding
anything, and made MegaLinter the gate of `main`.

## If it goes wrong

- **`MegaLinter` does not appear in Add checks**: GitHub only proposes checks that ran in the last days.
  Push any commit to a pull request to make it run, then try again
- **The Merge pull request button is green although MegaLinter failed**: the ruleset is not Active, or targets
  another branch

## Check your work

```text title="Ask your agent"
Check my work on Level 1 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --level 1
```

When every lab passes, claim your **MegaLinter Setup Basics** badge:

```text title="Ask your agent"
Give me the link to claim my Level 1 badge:
npx -y github:oxsecurity/megalinter-training claim --level 1
```

Open the link, pick **Level 1** in the list, add your LinkedIn profile URL if you want the badge on it,
and submit. The audit answers in the issue within a few minutes.

## Go deeper

- [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
