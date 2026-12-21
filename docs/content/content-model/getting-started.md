---
title: Getting started
description: An introduction to the website and its content documentation.
sidebar:
  order: 0
---

This repository powers the Mind over Machine website. It uses Astro and
AstroWind to turn content and page components into a static site. Most
editorial content lives in Markdown or MDX files in `astro/src/data/`; its
structure is validated by Astro content collections before publication.

These docs help content contributors write and preview entries and help
maintainers find the code behind each feature. The sidebar links to field
references and examples. Each page also identifies relevant implementation
files for troubleshooting or adapting a feature elsewhere.

Start with the appropriate content entry under `astro/src/data/`. Its
frontmatter, between `---` lines at the top, describes the content; the
Markdown body follows. A filename generally becomes the page slug. Use `.mdx`
when the body imports an Astro component; put imports after the closing
frontmatter delimiter. Changes appear on the published site after a build and
deployment.

Some collections support a `metadata` object with `title`,
`ignoreTitleTemplate`, `canonical`, `description`, `robots`, `openGraph` and
`twitter` fields. Rendering varies by page: consult the relevant route before
relying on a particular override. For example:

```yaml
metadata:
  title: A concise page title
  description: A description for search and sharing.
```

Use the draft build to preview `draft: true` before publishing. See the
localization guide for language-specific file naming and fallback rules.

## Implementation files

- Collection schemas: `astro/src/content.config.ts`.
- Content: `astro/src/data/`; generated pages: `astro/src/pages/`.
- Markdown and MDX setup: `astro/astro.config.ts`; metadata rendering:
  `astro/src/components/common/Metadata.astro` and `CommonMeta.astro`.
- Draft handling: `astro/src/utils/utils.ts` and collection-specific loaders.
