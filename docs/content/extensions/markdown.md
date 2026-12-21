---
title: Markdown processing
description: Use supported Markdown extensions and find their implementation.
---

Content supports Markdown; `.mdx` also permits component imports. In addition to
fact and callout directives, a paragraph ending in `{.kicker}` gets the
`kicker` class:

```md
An introductory sentence. {.kicker}
```

Reading time is calculated from rendered Markdown content for writings. Tables
are wrapped in a horizontally scrollable container. External links are
configured to open in a new tab with `noopener` and `noreferrer`; the external
URL helper determines which links qualify.

## Implementation files

- Plugin registration: `astro/astro.config.ts` for both Markdown and MDX.
- Kicker, reading time and tables: `astro/src/utils/frontmatter.ts`.
- Directives: `astro/src/utils/callouts.ts`.
- External-link classification: `astro/src/utils/external-links.ts` and
  `astro/src/utils/external-links.test.ts`.
- Reading-time display: `astro/src/components/blog/SinglePost.astro`.
