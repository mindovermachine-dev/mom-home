---
title: Customized AstroWind widgets
description: Use the site's additions to shared AstroWind page widgets.
---

These are page-composition components. Content authors normally edit
collection entries instead; maintainers can import the widgets into `.astro`
pages or MDX when composing a page.

## Features with an accented subtitle

```astro
---
import Features from '~/components/widgets/Features.astro';
---

<Features items={[{
  title: 'Community:',
  subtitle: 'Learn together',
  description: 'Share experience with others.',
  callToAction: { text: 'Get involved', href: '/get-involved/' },
}]} />
```

The item `subtitle` appears next to the title in the accent color. The item
can also have an icon and a call to action.

## Actions and spacing

`CallToAction` accepts `actions`, a single `callToAction`, or a top-level
`text` and `href` pair. `actions` takes precedence. For example:

```astro
---
import CallToAction from '~/components/widgets/CallToAction.astro';
---

<CallToAction title="Join us" callToAction={{ text: 'Get involved', href: '/get-involved/' }} />
```

`Timeline` renders an item's `callToAction` as a button or supplied HTML.
`WidgetWrapper` accepts `spacing="normal"` or `spacing="compact"`; its default
comes from `ui.widgetWrapper.spacing` in site configuration. The header and
footer add localized navigation, and blog list, grid, tags and highlighted-post
components accept a locale for links. The original announcement markup is
commented out.

## Implementation files

- Widgets: `astro/src/components/widgets/Features.astro`, `CallToAction.astro`,
  `Header.astro`, `Footer.astro`, `Announcement.astro`,
  `BlogHighlightedPosts.astro` and `BlogLatestPosts.astro`.
- Shared UI: `astro/src/components/ui/Timeline.astro` and `WidgetWrapper.astro`.
- Blog links: `astro/src/components/blog/Grid.astro`, `GridItem.astro`,
  `List.astro`, `ListItem.astro`, `Tags.astro`, `RelatedPosts.astro` and
  `ToBlogLink.astro`.
- Configuration and types: `astro/src/config.yaml`, `astro/src/navigation.ts`,
  `astro/src/types.d.ts` and `astro/vendor/integration/`.
- Brand fonts, colors and callout styles: `astro/src/components/CustomStyles.astro`;
  global styles: `astro/src/assets/styles/tailwind.css`.
- Example use: `astro/src/pages/index.astro`.
