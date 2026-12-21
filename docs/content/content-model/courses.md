---
title: Courses
description: Author course entries and connect translated course pages.
---

Create a Markdown or MDX entry under `astro/src/data/course/en/` or
`astro/src/data/course/da/`:

```md
---
title: Practical digital agency
excerpt: A short introduction to the course.
icon: tabler:bulb
translationSlug: praktisk-digital-handlekraft
audience: Teams and decision-makers.
duration: One day.
format: Workshop.
order: 1
draft: true
---

Describe what participants will learn and take away.
```

`title`, `excerpt`, `icon`, `audience`, `duration`, `format` and integer `order`
are required. `translationSlug`, `ogImage`, `draft` and `metadata` are optional.
Choose an icon available through the configured Astro icon integration.
`ogImage` overrides the locale's default social image. Lower `order` values
appear first. Drafts are hidden by default.

For a translation, create `da/praktisk-digital-handlekraft.md` and set its
`translationSlug` to the English filename without its extension. Set the
English `translationSlug` to the Danish filename. Each locale's page displays
the language switch only when its referenced translation exists; course
listings do not automatically fall back to the other language.

## Implementation files

- Schema: `astro/src/content.config.ts`; loader: `astro/src/utils/courses.ts`.
- English listing and detail: `astro/src/pages/courses/index.astro` and
  `astro/src/pages/courses/[slug]/index.astro`.
- Danish listing and detail: `astro/src/pages/da/courses/index.astro` and
  `astro/src/pages/da/courses/[slug]/index.astro`.
- Icon integration: `astro/astro.config.ts`; default social images:
  `astro/src/assets/images/courses/`.
