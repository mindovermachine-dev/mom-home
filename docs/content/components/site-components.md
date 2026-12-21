---
title: Site component map
description: Find the custom directory, gallery and navigation components.
sidebar:
  order: 1
---

These components are assembled by site routes rather than normally imported by
content writers. To change their displayed text or data, start with the
appropriate collection entry; to change their behavior, use the map below.

| Feature                                   | Component                                                               | Where it is used                          |
| ----------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------- |
| Writings gallery                          | `blog/Gallery.astro`, `blog/GalleryItem.astro`                          | English and Danish writings listings      |
| Post display and locale-aware return link | `blog/SinglePost.astro`, `blog/ToBlogLink.astro`                        | Writings detail pages                     |
| Profile attribution                       | `profiles/ProfileAttribution.astro`                                     | Post author, coauthor and reviewer labels |
| Event detail                              | `content/EventDetailPage.astro`                                         | Event detail routes                       |
| Event refresh                             | `EventClientFilter.astro`                                               | Event listing pages                       |
| Project directory and detail              | `content/ProjectDirectoryPage.astro`, `content/ProjectDetailPage.astro` | Project routes                            |
| Status and tag filters                    | `filters/StatusTagFilter.astro`                                         | Project directory                         |
| Missing-language page scaffold            | `common/LocaleUnavailablePage.astro`                                    | Present but not currently used by a route |

Paths in the table are relative to `astro/src/components/`. The gallery shows a
continuous chronological listing, and `ToBlogLink` chooses its destination from
the supplied locale. Project filters progressively enhance a static listing;
the unfiltered content remains available without JavaScript.

## Implementation files

- Components listed above under `astro/src/components/`.
- Routes: `astro/src/pages/[...blog]/`, `astro/src/pages/events.astro`,
  `astro/src/pages/events/`, `astro/src/pages/projects/`, and corresponding
  routes under `astro/src/pages/da/`.
- Data and behavior: `astro/src/utils/blog.ts`, `events.ts`, `projects.ts`,
  `profiles.ts`, `project-filters.ts` and `query-state.ts`.
- Modified shared components include `astro/src/components/common/Image.astro`,
  `astro/src/components/widgets/Header.astro`, `Footer.astro`, `CallToAction.astro`,
  `Features.astro`, `astro/src/components/ui/Timeline.astro` and `WidgetWrapper.astro`.
  Their exact differences from the initial AstroWind checkpoint are visible in
  the repository history.
