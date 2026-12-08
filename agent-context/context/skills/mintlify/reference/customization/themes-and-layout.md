# Themes, layout, and navigation

Themes: **mint, maple, palm, willow, linden, almond, aspen, luma, sequoia**.

## Theme versions

`mint`, `maple`, `luma`, `linden`, `almond`, `sequoia`, and `aspen` have a version 2, set with `"version": 2` in `docs.json`. Without it, they render version 1. The other themes only have version 1. Check the version before writing CSS or JS: the two versions share almost no hooks. See [selectors](selectors.md).

## Theme version 2 layout

All four version 2 themes share one layout and one set of `data-layout-item` and `data-component-item` hooks, so the version 1 per-theme table below doesn't apply.

- A sticky 48px banner and 56px navbar sit over a 270px sidebar, a 720px column, and a 270px table of contents, held to 1920px and centered. Search and Ask AI sit centered in the navbar; the light and dark toggle is at the end of the navbar in Mint and Maple and in the ⋯ menu in Luma.
- Breakpoints: below 1324px the table of contents hides and a `<Panel>` or API examples flow after the content; below 752px the column is fluid with 16px sides. In mint, aspen, luma, sequoia, and willow, below 1022px the navbar shows icon-only assistant, search, and menu buttons, and navigation, navbar links, language, and theme move into one menu: a drawer (`mobile-nav`) from 752px to 1022px, and a full-screen menu (`phone-nav`) below 752px. Test just below and at each one.
- Sticky offsets follow the header's measured height. On windows shorter than 480px and in print, the header and panels stop sticking.
- The assistant opens in a drawer that floats over the page instead of narrowing the content; below 640px it is a bottom sheet.
- Tabs that don't fit go into a **More** menu; navbar links that don't fit fold into the ⋯ menu. Both are done in CSS.
- Linden's version 2 top bar shows the favicon, site name, and the page path; tabs sit in a row below it. Below 1022px a menu holds the navigation, and below 1324px the header has an **On this page** button.
- Page modes are `default`, `custom`, and `assistant`. `wide`, `center`, and `frame` render the default layout; see [CSS variables](css-variables.md#theme-version-2-layout) to recreate them.

## Theme version 1 differences that affect customization

Hooks that share a name across version 1 themes can belong to different elements. Prefer `[data-layout-item="<region>"]` hooks, which select the same region in every version 1 theme. See [selectors](selectors.md#layout-regions).

| Theme        | Watch for                                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| mint, linden | Sticky `#sidebar` wraps `#sidebar-content`, which wraps a nested scroll viewport.                              |
| maple        | Fixed sidebar shell. Resizing the inner viewport leaves the shell and content offset unchanged.                |
| palm, aspen  | Sidebar and side panel offsets change with tabs and banner. Measure each; do not reuse overrides between them. |
| willow       | Footer has its own left offset; TOC ordering is reversed.                                                      |
| almond       | Content scrolls inside an inner `main`, not the window. Window scroll position does not reflect page position. |
| luma         | `#sidebar-content` is the fixed sidebar itself; the scroll area is `#navigation-items`.                        |
| sequoia      | Compact header; `primary-header-button` exists only here.                                                      |

## Theme version 1 layout

- Breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536 px. The desktop sidebar usually appears at lg and side panels at xl. Test just below and at each affected breakpoint.
- Mobile drawers and desktop navigation are separate nodes, and hidden desktop markup can stay mounted. Scope integrations to one variant.
- Set the desktop sidebar width with `--sidebar-width` on `:root`. Every theme applies it to the sidebar and its dependent content, header, and footer offsets. Do not set `width` on `#sidebar` or `#sidebar-content` directly, and do not add `resize`; the offsets will not follow.
- Set the body text column width with `--content-width`. Do not cap `#content-container` or `#content-area` directly; in several themes that shrinks the column or breaks centering.
- Sticky positions depend on the scroll ancestor, banner, and tab rows. `overflow: hidden` overrides can break scrolling.
- Menus and dialogs can be portaled outside their trigger. A child's `z-index` cannot escape its parent's stacking context.
- Page modes are `default`, `wide`, `custom`, `frame`, `center`, and `assistant`.

## Navigation

Use `docs.json.navigation` (groups, tabs, anchors, dropdowns, products, versions, languages) before imitating structure with CSS or JS.

- On version 1, a group with a root page navigates on title click and expands on chevron click. On version 2, a click on the group's row opens it and goes to its root page, and a second click on the root page's row closes it. Do not block either with one click handler.
- Author internal links with site paths and keep required version, product, or language prefixes. To navigate from a script without a full reload, call `window.mintlify.navigate(href)` instead of setting `location.href`. See [browser APIs](browser-apis.md).
- Hiding a navigation entry does not restrict access to its page.
- Active-state selectors are in [selectors](selectors.md).

See the [themes](https://mintlify.com/docs/customize/themes.md) and [navigation](https://mintlify.com/docs/organize/navigation.md) docs.
