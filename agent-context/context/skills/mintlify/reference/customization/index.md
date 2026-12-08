# Customize Mintlify documentation

Read the project's `docs.json` and existing CSS, JS, and snippets before editing. Identify the theme, theme version, page mode, navigation structure, and hosting base path.

## Check the theme version first

`"themeVersion": 2` with the `mint`, `maple`, `luma`, `linden`, `almond`, `sequoia`, `aspen`, or `willow` theme renders theme version 2; every other site renders version 1. The two versions render different markup, so no element selector works on both:

- **Version 2:** layout regions have `[data-layout-item="..."]` and components have `[data-component-item="..."]`. Version 1 IDs (`#sidebar`, `#content-area`, `#navbar`), classes (`.card`, `.callout`, `.code-block`), `data-component-part`, and `data-search-item` don't exist.
- **Version 1:** use the IDs, classes, and `data-component-part` hooks in [selectors](selectors.md#theme-version-1).

When upgrading a site, `mint upgrade` lists every version 1 hook in custom CSS and JS, with the version 2 hook when there is a direct one.

## Common requests

Most requests need only this list. Open a reference only when an item points to one. Where an item differs by theme version, it says so.

- **Brand color, fonts, page background, banner:** `docs.json` `colors`, `fonts`, `background.color`, `banner`. Not CSS.
- **Sidebar width:** `:root { --sidebar-width: 20rem; }` on version 1. On version 2, see [CSS variables](css-variables.md#theme-version-2-layout).
- **Reading column width:** version 1: `:root { --content-width: 768px; }`, default-mode pages only; the column grows only as far as the space beside the sidebar and table of contents allows. Version 2 has no `--content-width`; see [CSS variables](css-variables.md#theme-version-2-layout).
- **Body text size or line height:** version 2: set it on `[data-layout-item="content"]`. Version 1: set it on `#content`; paragraphs render as `span[data-as="p"]`, not `<p>`.
- **Style one page:** `html[data-current-path="/guides/quickstart"]` exists on both versions. Version 2: `html[data-current-path="/guides/quickstart"] [data-layout-item="page-title"] { ... }`. Version 1: `html[data-current-path="/guides/quickstart"] #page-title { ... }`.
- **Every instance of a component:** its hook. Version 2: `[data-component-item="alert"][data-variant="info"]`, `[data-component-item="code-block"]`, `[data-component-item="docs-table"]`, `[data-component-item="image"]`. Version 1: `.card`, `.callout[data-callout-type="note"]`, `[data-component-part="code-block-root"]`, `#content table`, `#content img`, `#content h2`. See [selectors](selectors.md).
- **Active sidebar link or group:** version 1: `#sidebar-content li[data-active] > a`; `.sidebar-group:has(> li[data-active])`. Version 2 rows are `[data-layout-item="sidebar-item"]` and `sidebar-group`; inspect the rendered DOM for the current-page state, which isn't documented.
- **Hide or show by screen size:** the element's hook inside `@media (max-width: 767px) { ... }`. Version 2: `[data-layout-item="table-of-contents"]`, `pagination`, `footer`. Version 1: `#table-of-contents`, `#pagination`, `#footer`. Version 2 breakpoints differ; see [themes and layout](themes-and-layout.md).
- **Dark mode variant:** `html.dark ...`
- **Styles or a custom animation on one page:** `` <style>{`...`}</style> `` in the page; rules are scoped to the page's content area, and keyframes must be named `page-<name>`. See [configuration](../configuration.md#css).
- **Animate an inline SVG:** SMIL elements (`<animate>`, `<animateTransform>`, `<animateMotion>`, `<set>`, `<mpath>`) inside the `<svg>`, with static string attributes; elements that use `{...}` expression attributes or that target `href`, `src`, `style`, or `on*` are removed. See [configuration](../configuration.md#css).
- **Track clicks or other events:** one delegated listener on `document`, installed once behind a `window` flag.
- **Add UI to page content on every page:** run once, then again on `mintlify:navigate`. See the [recipe](recipes.md#enhance-content-on-every-page).
- **Load a third-party script:** a documented `docs.json` integration first; otherwise inject it once behind a flag. See [browser APIs](browser-apis.md).
- **Interactive component:** a named export in `/snippets`. See [React and snippets](react-and-snippets.md).
- **Review or repair existing CSS:** follow the [audit checklist](audit.md).

## Choose the smallest mechanism

Prefer, in order: `docs.json` options, component props, an authored `className` on one instance, a React snippet, then global CSS, then global JS.

- Not every component forwards `className`; Banner, MDX, and Visibility do not. On version 2, `className` and `style` on `<video>` aren't applied.
- Snippets use named exports and injected hooks. npm imports need third-party libraries (Enterprise add-on), a `packages` key in `docs.json`, a `package.json`, and a lockfile; see `react-and-snippets.md`. Browser access belongs in effects with cleanup.
- Global CSS and JS apply site-wide with no ordering guarantee across files. Global JS runs once per document load, not per navigation.
- Prefer documented integrations for analytics, consent, and widgets over injected scripts.
- CSS cannot add server data, replace full-page search, or provide accessible status messages through pseudo-content. Global `.js` files are not importable modules; keep JSX components in `/snippets`.

## Rules

- Preserve exact selector syntax. `.card`, `card`, `#sidebar`, and `[data-component-part="card-icon"]` select different things, and `[data-active]` differs from `[data-active="true"]`.
- Write selectors for the site's theme version. Don't add version 1 hooks to a version 2 site, or the reverse.
- To change every instance of a component, write global CSS on its stable hook. Do not add the same `className` to each instance; new instances will miss it. Use `className` only to style one instance differently.
- Use `html.dark` for dark mode, not only `prefers-color-scheme`. Visitors can choose a theme independently of their OS.
- Do not write a bare `:has(...)` with no element before it, and do not use `:has()` with a descendant argument on `html`, `body`, or layout regions. Both make the browser recheck large parts of the document on every DOM change, which slows rendering on large pages. Anchor `:has()` to the closest specific parent with a direct child argument, such as `.example-card:has(> img)`. That is fine even on a layout region: on version 1, `#content:has(> .callout[data-callout-type="warning"])` styles pages with a top-level Warning (not one nested in Tabs, Steps, or other components). The public docs also show `body:has([data-page-href="/your-page"])` for version 2 pages, including the removed page mode recipes; prefer `html[data-current-path="/your-page"]` for new rules, which needs no `:has()`.
- Do not couple customizations to generated IDs, `data-testid`, utility classes, or heading anchor generation.
- Selectors in the public custom CSS docs are best-effort and can change. Other hooks in these references have no stability promise. Inspect the rendered DOM before relying on either.
- Never assign a new `window.mintlify` object, and never put secrets in browser-readable content.

## References

- [Selectors](selectors.md): version 2 `data-layout-item` and `data-component-item` hooks, version 1 IDs, classes, component parts, and state attributes.
- [Audit](audit.md): reviewing or repairing existing custom CSS.
- [CSS variables](css-variables.md): color formats, fonts, layout lengths, Tree tokens, by theme version.
- [Browser APIs](browser-apis.md): `window.mintlify`, events, and script lifecycle across navigation.
- [Themes and layout](themes-and-layout.md): theme versions, theme differences, breakpoints, sticky offsets, portals.
- [Components](components.md): built-in component customization and icon rendering.
- [React and snippets](react-and-snippets.md): snippet exports, hooks, imports, nesting limits.
- [Recipes](recipes.md): complete examples.

## Verify

Check initial load, repeated internal navigation, back/forward, light and dark mode, and affected breakpoints, on the site's theme version. For layout changes, check content offsets, sticky regions, scroll containers, and overlays. For scripts, confirm single initialization and cleanup. Report what you verified and what remains unchecked.
