---
title: Services
description: Create a service detail page.
---

Create a Markdown or MDX file in `astro/src/data/service/`. For example:

```md
---
title: Workshop facilitation
excerpt: A short summary for the service.
order: 2
image: ~/assets/images/example.png
cta:
  ctaurl: https://example.com/contact
  caption: Discuss a workshop
  repeat: true
draft: true
---

Describe the service and what participants can expect.
```

Only `title` is required. `excerpt`, `image`, integer `order`, `draft` and
`metadata` are optional. If `cta` is supplied, `ctaurl` is required; `caption`,
`icon` and `repeat` are optional. `repeat: true` shows the action again after
the body. Replace the example image and URL with real destinations.

The filename forms `/services/<slug>/`. Add a same-slug Danish translation in
`astro/src/data/service/da/`; Danish detail routes can fall back to English.
The loader orders entries by `order` and then title, but the current services
landing pages are authored separately and do not automatically list the
collection. Update those pages separately if a service should be linked there.
Drafts are hidden by default.

## Implementation files

- Schema: `astro/src/content.config.ts`; loading and ordering:
  `astro/src/utils/services.ts`.
- Listings and detail routes: `astro/src/pages/services.astro`,
  `astro/src/pages/services/[slug]/index.astro` and their counterparts under
  `astro/src/pages/da/`.
- Image rendering: `astro/src/components/common/MomImage.astro` and
  `astro/src/components/common/Image.astro`.
