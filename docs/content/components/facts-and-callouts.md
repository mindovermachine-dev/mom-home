---
title: Facts and callouts
description: Add highlighted notes and fact boxes to Markdown and MDX content.
---

Use a container directive in Markdown or MDX:

```md
:::note[Before you start]
Bring your questions to the session.
:::

:::fact[Key idea | right | small]
The fact can contain **Markdown** and links.
:::
```

The built-in callout names are `tip`, `note`, `warning`, `caution` and `fact`.
The label is optional; the default is the capitalized type. Fact labels can
include a title, position (`left`, `center`, `right`) and size (`small`,
`medium`, `large`, `full`), separated by `|`. The default fact position is
`center` and the default size is `medium`.

In an `.mdx` entry, `MomFact` is another way to display a fact box:

```mdx
import MomFact from "~/components/common/MomFact.astro";

<MomFact title="Key idea" position="right" size="small">
  The fact's content goes here.
</MomFact>
```

`title` and `class` are optional; `position` and `size` use the values and
defaults above. The component and directive share styling but have different
markup; use the directive when no MDX import is needed.

## Implementation files

- Directive parser: `astro/src/utils/callouts.ts`; registration:
  `astro/astro.config.ts`.
- Component: `astro/src/components/common/MomFact.astro`.
- Styles: `astro/src/assets/styles/components/mom-fact.scss` and
  `astro/src/assets/styles/tailwind.css`; global imports:
  `astro/src/layouts/Layout.astro`.
- Examples: `astro/src/data/post/shift-left.mdx` and
  `astro/src/data/event/mom-techtalks.mdx`.
