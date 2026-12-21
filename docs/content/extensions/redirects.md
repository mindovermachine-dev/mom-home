---
title: Frontmatter redirects
description: Preserve old paths when moving a writing or Markdown page.
---

Add a site-relative old path to a writing's frontmatter:

```yaml
redirect-from: /essays/example/
```

Multiple old paths can be listed:

```yaml
redirect-from:
  - /essays/example/
  - /old-example/
```

The collector also accepts `redirectFrom`. It scans Markdown content under
`astro/src/pages/` and `astro/src/data/post/`, derives the new path from the
file and locale, and configures static redirects during the Astro build. Post
targets use the configured collector prefix `/writings`. Check the generated
site when renaming files or changing permalink configuration. External redirect
sources are ignored. If two files claim the same source, the first mapping is
kept and a warning is emitted.

PDF and Giscus files in the integrations directory are disabled configuration
scaffolds, not active site features.

## Implementation files

- Collector: `astro/src/lib/integrations/frontmatter-redirects.ts`.
- Registration, roots and conflict warnings: `astro/astro.config.ts`.
- Example: `astro/src/data/post/say-ai-again-i-dare-you.mdx`.
- Disabled scaffolds: `astro/src/lib/integrations/pdf-support.ts` and
  `astro/src/lib/integrations/giscus-support.ts`.
