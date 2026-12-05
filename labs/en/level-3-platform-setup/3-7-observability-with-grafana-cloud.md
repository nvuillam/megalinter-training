---
id: lab-3-7
title: "Lab 3.7 - Observability with Grafana Cloud"
description: "Send every MegaLinter run to Grafana Cloud and open the dashboards."
level: 3
lab: 7
lang: en
depends_on:
  variables: [API_REPORTER, API_REPORTER_PROVIDER, API_REPORTER_URL, API_REPORTER_METRICS_URL, API_REPORTER_BASIC_AUTH_USERNAME, API_REPORTER_BASIC_AUTH_PASSWORD, API_REPORTER_METRICS_BASIC_AUTH_USERNAME, API_REPORTER_METRICS_BASIC_AUTH_PASSWORD]
  runner_options: [--upload-dashboards]
  skills: [megalinter-setup]
  linters: []
  reporters: [Api]
  ci: [gitHubActions]
  docs: [observability]
  hooks: []
---

# Lab 3.7 - Observability with Grafana Cloud

One repository's report answers "is this pull request clean?". A platform owner needs "how are all our
repositories doing, and is it getting better?". MegaLinter sends each run to an observability platform
and ships ready-made dashboards.

## The situation

Maya presents code quality to the leadership every month. She wants one dashboard for all Patchwork
repositories: health score, errors over time, the linters that fail most.

## Before you start

- Lab 3.6 is done
- A free [Grafana Cloud](https://grafana.com/auth/sign-up/create-user) account, with a stack

## Steps

### 1. Collect the Grafana Cloud endpoints

Goal: the URLs and credentials MegaLinter sends to.

#### Do

1. In your Grafana Cloud portal, open your stack, then **Loki**, **Details**: note the URL and the user.
2. Do the same for **Prometheus**: note the remote write URL and the user.
3. Create an **access policy token** with the scopes `logs:write` and `metrics:write`, and copy it.
4. Create a **service account token** in your Grafana instance (**Administration**, **Service
   accounts**) with the **Editor** role: it is the `GRAFANA_TOKEN` of step 3, used once to upload the
   dashboards.

#### Why

MegaLinter sends one log line per linter to Loki and metrics to Prometheus. The dashboards need both.

#### You should now see

Two URLs, two users, one access policy token, one service account token, and your Grafana URL
(`https://<stack>.grafana.net`), the `GRAFANA_URL` of step 3.

### 2. Add the secrets and turn the reporter on

Goal: every Patchwork run reaches Grafana.

#### Do

1. In your fork, open **Settings**, **Secrets and variables**, **Actions**, and add the repository
   secrets `API_REPORTER_URL`, `API_REPORTER_BASIC_AUTH_USERNAME`, `API_REPORTER_BASIC_AUTH_PASSWORD`
   (Loki), `API_REPORTER_METRICS_URL`, `API_REPORTER_METRICS_BASIC_AUTH_USERNAME`,
   `API_REPORTER_METRICS_BASIC_AUTH_PASSWORD` (Prometheus). Both passwords are the access policy token.
2. Send:

    ```text title="Ask your agent"
    Use the megalinter-setup skill to turn on the API reporter for Grafana in our
    MegaLinter setup: API_REPORTER true, provider grafana, and pass the six API_REPORTER
    secrets to the MegaLinter step of the workflow. Open a pull request, watch it until
    it is green, then I will merge it.
    ```

3. Merge it.

#### Why

Secrets stay in GitHub, the workflow passes them to MegaLinter as environment variables, and nothing
secret is committed. The template of the workflow already holds the lines, commented.

#### You should now see

The workflow passes the six secrets; the MegaLinter log says the API reporter sent its data.

### 3. Upload the dashboards

Goal: the MegaLinter dashboards in your Grafana.

#### Do

1. Send:

    ```text title="Ask your agent"
    Upload the MegaLinter dashboards to my Grafana Cloud instance with
    mega-linter-runner --upload-dashboards grafana. I will give you GRAFANA_URL and
    GRAFANA_TOKEN as environment variables for this command only: never write them in a file.
    ```

2. Open Grafana, then **Dashboards**, then the **MegaLinter** folder.

#### You should now see

The overview dashboard with your fork's repository, its health score and the run you just merged.

## If it goes wrong

- **401 from Loki or Prometheus**: the access policy token lacks a scope, or the user number is wrong
- **The dashboards are empty**: they show data from the moment the reporter was on. Merge one more
  pull request

## Check your work

```text title="Ask your agent"
Check my work on Lab 3.7 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 3.7
```

## Go deeper

- [Observability](https://megalinter.io/latest/observability/): Grafana, Datadog, Elastic, New Relic
