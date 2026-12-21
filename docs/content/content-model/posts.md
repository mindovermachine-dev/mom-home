---
title: Writings and posts
description: Create writings with attribution, images, categories and discussion links.
---

Create an English `.md` or `.mdx` file in `astro/src/data/post/`. The filename
becomes the slug. Use `.mdx` when importing components:

```mdx
---
title: An example writing
publishDate: 2026-10-15T00:00:00Z
excerpt: A short introduction shown in the gallery and on the page.
author: lakruzz
coauthor: buep
reviewers:
  - blikest
category: Essays
tags:
  - Community
image: ~/assets/images/posts/example.png
image-text: An optional caption for the cover image.
debate:
  mastodon: https://example.com/discussion
draft: true
---

import MomImage from "~/components/common/MomImage.astro";

The writing begins here.

<MomImage
  src="~/assets/images/posts/example.png"
  alt="Describe the image"
  width="medium"
/>
```

Replace example images and profile IDs with existing files and IDs. `title` is
the only schema-required field, but an explicit publication date is strongly
recommended: when omitted, it defaults to the time the post is loaded.
`updateDate`, `excerpt`, `image`, `image-text`, `category`, `tags`, `author`,
`coauthor`, `reviewers`, `draft` and `metadata` are optional. `debate` accepts
optional `mastodon`, `linkedin` and `bluesky` URLs.

The current permalink is `/writings/<slug>/`. Add a Danish translation with the
same filename under `astro/src/data/post/da/`; the listing prefers the current
language and falls back to the other. The optional profile IDs link attribution
to profiles; unknown IDs appear as plain text. Drafts are excluded by default.
See the draft build guide before publishing.

## Implementation files

- Schema: `astro/src/content.config.ts`; loader and locale selection:
  `astro/src/utils/blog.ts`.
- Permalinks and configuration: `astro/src/utils/permalinks.ts` and
  `astro/src/config.yaml`.
- Gallery: `astro/src/components/blog/Gallery.astro` and `GalleryItem.astro`;
  listing routes: `astro/src/pages/[...blog]/[...page].astro` and its
  `astro/src/pages/da/` counterpart.
- Post display and navigation: `astro/src/components/blog/SinglePost.astro`,
  `Tags.astro`, `RelatedPosts.astro` and `ToBlogLink.astro`.
- Attribution and profile relations: `astro/src/components/profiles/ProfileAttribution.astro`
  and `astro/src/utils/profiles.ts`.
