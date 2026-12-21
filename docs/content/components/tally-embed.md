---
title: Tally embeds
description: Embed a Tally form in an MDX content body.
---

In an `.mdx` entry, import the component and supply the Tally form ID and an
accessible title:

```mdx
import TallyEmbed from "~/components/content/TallyEmbed.astro";

<TallyEmbed formId="5XBAPQ" title="Digital Suverænitet" />
```

`formId` and `title` are required; `id` is optional and can provide an anchor.
The component loads Tally's external embed script and supplies the iframe URL
if that script fails. Visitors need JavaScript for the iframe URL to be set.

The event frontmatter `signup.embeddedTallyURL` is accepted by the schema but
is not currently used by the event detail renderer. Use an MDX embed when an
inline form is needed and the form owner has approved its use.

## Implementation files

- Component and script: `astro/src/components/content/TallyEmbed.astro`.
- Existing usage: `astro/src/data/post/dont-miss-a-beat.mdx`.
- Event schema and detail: `astro/src/content.config.ts` and
  `astro/src/components/content/EventDetailPage.astro`.
