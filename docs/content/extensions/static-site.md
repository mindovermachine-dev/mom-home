---
title: Static site behavior
description: Understand static generation, filters, images and deployment constraints.
---

The website is generated as static HTML. Content files and Astro routes are the
source of truth; changing a content entry requires a new build and deployment.
Local development and build commands run from the repository root:

```bash
npm run dev
npm run build
```

The project directory can be shared with a filter, for example
`/projects/?status=lab&tags=devx,python`. Status must be a supported project
status. Tags are comma-separated, case-insensitive and match any selected tag.
Filtering is a client-side enhancement: without JavaScript, the complete
unfiltered static list remains usable.

Event lists are split into upcoming and past at build time. An optional client
script rechecks displayed upcoming entries on page load. Text dates remain
upcoming. If precise classification matters, provide a recognizable time and
duration; see the event reference.

Local images are processed through Astro's image service. Supported remote CDN
images can be transformed by the image wrapper; other remote images depend on
the configured allowed domains. GitHub Pages supplies deployment site and base
values; avoid hard-coding a repository subpath.

## Implementation files

- Astro build, integrations and image domains: `astro/astro.config.ts`.
- Site configuration and navigation: `astro/src/config.yaml`,
  `astro/src/navigation.ts`, `astro/vendor/integration/`.
- Filters: `astro/src/components/filters/StatusTagFilter.astro`,
  `astro/src/utils/project-filters.ts`, `astro/src/utils/query-state.ts`.
- Event lists and refresh: `astro/src/pages/events.astro`,
  `astro/src/pages/da/events.astro`, `astro/src/utils/events.ts`,
  `astro/src/components/EventClientFilter.astro`.
- Images: `astro/src/components/common/Image.astro`,
  `astro/src/components/common/MomImage.astro`, `astro/src/utils/images.ts`.
- Scripts and deployment: root `package.json`, `astro/package.json`, and
  `.github/workflows/`.
