---
title: Repository workflows
description: Locate the custom issue, deployment and quality workflows.
---

The repository includes automation for issue intake, reporting, checks and
deployment. For example, an opened issue can be reviewed by the issue
clarifier, which requests missing information when needed. The daily report
workflow summarizes issue activity on weekdays. These workflows are separate
from the profile and project forms and their implementation skills.

The documentation site has its own build and deployment workflow. The website
and documentation are separate static builds; changes under `docs/` do not
change the website content collections.

## Implementation files

- Agentic workflow sources and generated locks:
  `.github/workflows/review-issue.md`,
  `.github/workflows/review-issue.lock.yml`,
  `.github/workflows/daily-issues-report.md` and
  `.github/workflows/daily-issues-report.lock.yml`.
- Documentation deployment: `.github/workflows/deploy-docs.yml` and
  `docs/site.config.mjs`.
- Website pipeline: `.github/workflows/stage.yml`, `ready.yml`,
  `release-to-prod.yml`, `pr-to-ready.yml` and `wrapup.yml`.
- Runner setup: `.github/workflows/copilot-setup-steps.yml` and
  `.github/actions/prep-runner/action.yml`.
- Local quality waves: `.insitu.yml`, `.githooks/` and root `package.json`.
