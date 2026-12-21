---
title: Localization and fallbacks
description: Create English and Danish content and understand fallback routes.
---

English is the default site at `/`; Danish routes start with `/da/`. Translation
rules depend on the collection:

| Content  | How to add Danish                                                                | Fallback behavior                                                                   |
| -------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Writings | Add a same-slug file in `post/da/`                                               | Each listing prefers its language and falls back to the other                       |
| Events   | Add a same-slug file in `event/da/`                                              | Danish listing and detail can fall back to English; English uses English entries    |
| Projects | Add a same-slug file in `project/da/`                                            | Both directories prefer their language and fall back to the other                   |
| Services | Add a same-slug file in `service/da/`                                            | Danish detail can fall back to English; the landing pages are authored separately   |
| Courses  | Create files in `course/en/` and `course/da/`, and set `translationSlug` on each | Language switch appears when the referenced translation exists; no listing fallback |
| Profiles | One shared profile file                                                          | Both languages render that profile                                                  |

For example, `post/example.mdx` and `post/da/example.mdx` are two versions of
the same writing. Courses differ: translated filenames can differ and the
`translationSlug` field identifies the other filename. See the course reference
for an example.

Some missing Danish pages use a generated fallback to their English equivalent.
The page layout displays a fallback notice where applicable. These are static
build routes, not server-side redirects or automatic translation.

## Implementation files

- Locale configuration: `astro/astro.config.ts`, `astro/src/config.yaml`.
- Collection selection: `astro/src/utils/blog.ts`, `events.ts`, `projects.ts`,
  `services.ts` and `courses.ts`.
- Fallback discovery and routing: `astro/src/lib/i18n/fallback-routes.ts` and
  `astro/src/pages/da/[...slug].astro`.
- Notice and language navigation: `astro/src/layouts/PageLayout.astro` and
  `astro/src/components/widgets/Header.astro`.
- Course switch: `astro/src/pages/courses/[slug]/index.astro` and
  `astro/src/pages/da/courses/[slug]/index.astro`.
