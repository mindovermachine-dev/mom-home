---
title: HeroX
description: Compose the home-page hero with actions, an image and a caption.
---

`HeroX` is a page-composition component rather than a content-collection field.
Use it from an Astro page:

```astro
---
import HeroX from '~/components/widgets/HeroX.astro';
---

<HeroX
  title="Our work"
  subtitle="Explore the community."
  image={{ src: '~/assets/images/hero-image.png', alt: 'Our work' }}
  imageCaption="A caption for the image."
  actions={[{ text: 'Read writings', href: '/writings/' }]}
  overlayActions={[{ text: 'Explore', href: '/projects/', position: 'left' }]}
/>
```

The optional `title`, `subtitle`, `tagline`, `content`, `actions`, `image`,
`imageCaption`, `overlayActions`, `id` and `bg` configure the section. Named
slots can provide rich `title`, `subtitle`, `content`, `actions`, `image` and
`bg` instead. Overlay actions appear over an image; each can use `position`
`left` or `right`. See the existing home page for a slot-based example.

## Implementation files

- Component: `astro/src/components/widgets/HeroX.astro`.
- Props: `astro/src/types.d.ts` (`HeroX` and `HeroXOverlayAction`).
- Dependencies: `astro/src/components/common/Image.astro` and
  `astro/src/components/ui/Button.astro`.
- Usage: `astro/src/pages/index.astro` and `astro/src/pages/da/index.astro`.
