---
id: lab-3-4
title: "Lab 3.4 - Your own rule as a MegaLinter plugin"
description: "Write a MegaLinter plugin that catches the hackathon shortcuts, share it, then fix what it finds."
level: 3
lab: 4
lang: en
depends_on:
  variables: [PLUGINS]
  runner_options: []
  skills: [megalinter-setup, megalinter-fix]
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: [plugins]
  hooks: []
---

# Lab 3.4 - Your own rule as a MegaLinter plugin

Some rules belong to your team alone. A MegaLinter plugin adds a linter of your own, described in the
same format as the built-in ones, and every repository that lists it runs it.

## The situation

The hackathon left `HACKATHON-TODO` comments where the team cut corners. Maya wants none of them on
`main` ever again, in any repository: a team rule, enforced like any other.

## Before you start

- Lab 3.1 is done: the configuration repository exists

## Steps

### 1. Write the plugin

Goal: a plugin descriptor in the configuration repository.

#### Do

1. Send:

    ```text title="Ask your agent"
    Read https://megalinter.io/latest/plugins/ and write a MegaLinter plugin in my
    megalinter-training-config repository, in a folder mega-linter-plugin-hackathon,
    with a linter that fails on any line containing HACKATHON-TODO in Python, TypeScript,
    JavaScript, shell and Markdown files. Use a tool available in the MegaLinter image
    (awk or grep), report each finding with its file and line, and meet every requirement
    of the plugin page: SARIF, native_install, examples, linter_url. Push it.
    ```

#### Why

A plugin is a descriptor, the YAML format of every built-in MegaLinter linter. Its URL must contain
`mega-linter-plugin-<name>/` and its file must end with `.megalinter-descriptor.yml`. Using a tool that
is already in the image avoids any install step.

#### You should now see

`mega-linter-plugin-hackathon/hackathon.megalinter-descriptor.yml` (or a similar name) in the
configuration repository.

### 2. Use it in every repository

Goal: the plugin runs on Patchwork.

#### Do

1. Send:

    ```text title="Ask your agent"
    Add the raw URL of the plugin descriptor to PLUGINS in the shared mega-linter-base.yml,
    and push it. Then, on a new Patchwork branch, push an empty commit and open a pull
    request, and show me what the new linter reports.
    ```

#### Why

Listing the plugin in the shared configuration activates it for every repository that extends it, at
once.

#### You should now see

A red MegaLinter check on the pull request, with your linter reporting the `HACKATHON-TODO` lines.

### 3. Fix what it found

Goal: no hackathon shortcut left.

#### Do

1. Send:

    ```text title="Ask your agent"
    On that branch, resolve every HACKATHON-TODO for real (or turn it into a tracked
    issue in my fork and remove the comment). Watch the pull request until it is green.
    ```

2. Merge it.

#### You should now see

The pull request merged, green, and no `HACKATHON-TODO` left on `main`.

## If it goes wrong

- **"Plugin descriptor not found" or a URL error**: the URL must be the raw one
  (`raw.githubusercontent.com`), and contain `mega-linter-plugin-`
- **The linter passes when it should fail**: `grep` returns 0 when it finds something. Ask your agent to
  invert the exit code, or to use `awk` with an explicit exit

## Check your work

```text title="Ask your agent"
Check my work on Lab 3.4 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 3.4
```

## Go deeper

- [Plugins](https://megalinter.io/latest/plugins/) and the plugins catalog
- [Descriptor schema](https://megalinter.io/latest/descriptor-schema/)
