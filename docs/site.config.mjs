// Steering config for remote-astro-theme: builds docs/content with the theme below.
export default {
  //theme: "mindovermachine-dev/mom-doc-theme@main",
  theme: "mindovermachine-dev/mom-doc-theme@main",
  // Raw Astro config, merged over the theme's astro.config.mjs.
  astro: {
    site: "https://docs.mindovermachine.dev",
    base: "/mom-home",
    server: { host: true },
  },
  title: "mom-home developer docs",
  // null (not undefined) so the theme's default "/da/" redirect is overridden.
  rootRedirect: null,
  defaultLocale: "root",
  locales: {
    root: { label: "English", lang: "en" },
  },
  social: [
    {
      icon: "github",
      label: "GitHub",
      href: "https://github.com/mindovermachine-dev",
    },
  ],
  // Keep documentation sections one folder deep for the sidebar.
  sidebar: [
    {
      label: "Content model",
      items: [{ autogenerate: { directory: "content-model" } }],
    },
    {
      label: "Components",
      items: [{ autogenerate: { directory: "components" } }],
    },
    {
      label: "Widgets",
      items: [{ autogenerate: { directory: "widgets" } }],
    },
    {
      label: "Extensions",
      items: [{ autogenerate: { directory: "extensions" } }],
    },
    {
      label: "GitHub and skills",
      items: [{ autogenerate: { directory: "github" } }],
    },
    { label: "Build", items: [{ autogenerate: { directory: "build" } }] },
    { label: "Review", items: [{ autogenerate: { directory: "review" } }] },
  ],
};
