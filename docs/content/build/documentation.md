---
title: Build the documentation
description: Edit, preview and check the separate developer documentation site.
---

Documentation content lives under `docs/content/`, with each section one folder
deep for the sidebar. Each page needs `title` and
`description` frontmatter. Put content-writer examples first and include an
implementation-files section so maintainers can trace the behavior.

From the repository root:

```bash
npm run docs:dev
npm run docs:build
npm run docs:preview
```

The docs use the remote Astro theme configured in `docs/site.config.mjs`, not
the website's AstroWind configuration. The sidebar must include a folder for
its pages to be discoverable. Check the build output after changing navigation
or adding pages.

## Implementation files

- Content and navigation: `docs/content/` and `docs/site.config.mjs`.
- Commands and theme dependency: root `package.json`.
- Deployment: `.github/workflows/deploy-docs.yml`.
- Repository quality gates: `.insitu.yml`.
