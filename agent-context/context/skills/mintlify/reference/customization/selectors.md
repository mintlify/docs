# Selectors and component state

Theme version 1 and theme version 2 render different markup. Check `version` in `docs.json` (version 2 needs `"version": 2`), then use only that version's section. The [public custom CSS docs](https://mintlify.com/docs/customize/custom-scripts.md) list the hooks for both versions. All hooks exist only when their owning element renders.

## Syntax

| Syntax                              | Selects                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `[data-layout-item="sidebar"]`      | A version 2 layout region                                                   |
| `[data-component-item="alert"]`     | A version 2 component or component part                                     |
| `.card`                             | An element with the `card` class                                            |
| `card`                              | An element whose tag is `<card>`. It does not match `div.card`.             |
| `#sidebar`                          | The element with ID `sidebar` (version 1). It does not necessarily own the scroll area. |
| `[data-component-part="card-icon"]` | A nested component part (version 1)                                         |
| `html.dark .example-card`           | An authored class in dark mode, including explicit theme selection          |

Native selectors such as `main`, `a`, `img`, `svg`, and `footer` match many unrelated elements. Scope them to an authored class or a known region.

## Theme version 2

Version 2 has none of version 1's layout IDs (`#navbar`, `#sidebar`, `#content-area`, `#table-of-contents`, `#footer`, `#banner`, `#search-input`, `#chat-assistant-sheet`, `#topbar-cta-button`), component classes (`.callout`, `.code-block`, `.accordion`, `.frame`, `.tree`, `.link`, `.card-group`), `data-callout-type`, `data-search-item`, or the search, assistant, and API page classes. A version 1 selector on a version 2 site matches nothing.

### Layout

Use as `[data-layout-item="<name>"]`.

| Area | Values |
| ---- | ------ |
| Page | `header` (sticky banner and navbar), `banner`, `layout` (grid of sidebar, content, and right column), `content` (article column), `article` (has `data-page-href` and `data-page-title`), `background-image` |
| Page header | `page-header`, `eyebrow`, `page-title`, `page-actions`, `page-description`, `narration-player`; on phones `page-bar`, `page-bar-trigger`, `page-bar-popup` |
| Right column | `right-rail` (its `data-rail` is `panel`, `examples`, or `toc`), `table-of-contents`, `table-of-contents-item`, `panel` |
| Navbar | `navbar`, `context-switcher` and `context-switcher-popup` (product and version), `search-entry`, `assistant-entry`, `assistant-search`, `navbar-links`, `navbar-primary` (the primary CTA button itself), `login`, `logout`, `language-menu`, `language-menu-popup`, `more-menu`, `more-menu-popup`, `theme-toggle` |
| Tabs | `tabs`, `tabs-item` (each tab, also in the phone menu), `tabs-more`, `tabs-item-popup`, `tabs-more-popup` |
| Small screens | `mobile-nav` (tablet drawer), `mobile-nav-trigger`, `phone-nav`, `phone-nav-trigger`. Menu sections have `data-phone-nav-section` `switcher`, `picker`, `tabs`, `links`, or `footer`. |
| Sidebar | `sidebar`, `dropdown-switcher`, `dropdown-switcher-popup`, `global-anchors`, `sidebar-anchor`, `sidebar-group`, `sidebar-group-trigger`, `sidebar-item` (page row), `sidebar-label`, `sidebar-external-mark`. The anchors list has `data-sidebar-section="anchors"` and the page tree `data-sidebar-section="items"`. |
| Footers | `page-footer`, `page-feedback`, `feedback-form`, `pagination`, `pagination-previous`, `pagination-next`, `footer`, `footer-column`, `footer-link`, `footer-socials`, `footer-social`, `powered-by` |
| Search | `search` (the palette), `search-input`, `search-result`, `search-filter`, `search-filter-popup`, `search-page` (the `/search` page) |
| Assistant | `assistant-sheet`, `assistant`, `assistant-header`, `assistant-conversation`, `assistant-attachment`, `assistant-code-block`, `assistant-composer`, `assistant-input`, `assistant-send`, `assistant-clear`, `assistant-close`, `assistant-disclaimer`, `assistant-contact-form`, `assistant-bar` (bar at the bottom of the page), `assistant-bar-input`, `assistant-card` (answer card above the bar), `assistant-open-panel`, `assistant-minimize`, `text-selection` (the **Add to assistant** button) |
| 404 page | `not-found`, `not-found-suggestions` |

Inside the search palette, parts also have `data-component-item` values: `command-popup`, `command-input`, `command-item`, `command-link-item`, `command-item-text`, `command-item-path`, `command-item-description`, `command-footer`. Matches are `mark` elements. Group-root directories have `[data-component-name="directory"]` with `data-directory-style`.

### Components

Use as `[data-component-item="<name>"]`.

| Component | Values |
| --------- | ------ |
| Callouts | `alert`, with `data-variant` `info`, `success`, `warning`, `destructive`, or `default`. Inspect which variant each callout type renders. |
| Accordion | `accordion` (its `data-variant` tells a single accordion from a group), `accordion-item`, `accordion-trigger`, `accordion-title`, `accordion-description`, `accordion-panel` |
| Badge | `badge`, `badge-label` |
| Code | `code-block` and its parts |
| Steps | `steps`, `steps-item`, `steps-marker`, `steps-title`, `steps-anchor` |
| Tabs | `tabs`, `tabs-list`, `tabs-tab`, `tabs-panel` |
| Tooltip | `tooltip-trigger`, `tooltip-trigger-icon`, `tooltip-popup` |
| Tree | `tree`, `tree-item`, `tree-row`, `tree-label`, `tree-folder-icon`, `tree-file-icon` |
| Frame | `frame`, `frame-content`, `frame-caption`, `frame-hint` |
| Update | `changelog`, `changelog-month`, `changelog-entry`, `changelog-date`, `changelog-header`, `changelog-title`, `changelog-version`, `changelog-tags`, `changelog-body` |
| Other components | `icon`, `mermaid`, `prompt`, `color-palette`, `color-palette-row`, `color-palette-title` |
| Text | `link`, `link-label`, `link-end-icon`; `list` (with `data-marker`), `list-item`, `list-marker`; `quote`, `quote-text`, `quote-attribution`; `highlight` (from `<mark>`, with `data-color` and `data-background`) |
| Tables | `docs-table`, `docs-table-scroller`, `docs-table-content` (the `<table>`), `docs-table-header-cell`, `docs-table-cell`, `docs-table-row-header` |
| Math | `formula-inline`, `formula-block`, `formula-error` |
| Media | `image`, `image-media`, `video`, `video-loop`, `video-embed` |
| API pages | `api-endpoint`, `api-fields`, `api-field`, `api-examples`, `api-playground-endpoint` |

GraphQL pages use `[data-component-part="graphql-signature"]`, `graphql-arguments`, `graphql-returns`, `graphql-fields`, `graphql-enum-values`, `graphql-type-links`, and `graphql-deprecation-reason`.

Cards and columns have no documented version 2 hook, and state attributes (current sidebar row, active tab, active TOC item) aren't documented. Inspect the rendered DOM before relying on them.

### Target one page

`<html>` has `data-current-path` on both versions, and the version 2 article has `data-page-href`:

```css
html[data-current-path="/quickstart"] [data-layout-item="sidebar"] {
  display: none;
}
```

The public docs also show `body:has([data-page-href="/quickstart"]) ...`.

## Theme version 1

Use these hooks only on version 1 sites. `html[data-current-path]` also exists on version 2, and some `data-layout-item` names appear in both versions' lists.

### Layout regions

Target the main layout regions with `[data-layout-item="<region>"]`. These are version 1's region names; version 2 uses a different list (see [Theme version 2](#layout)). Each region has the same hook in every version 1 theme, while IDs such as `#sidebar-content` point to different elements in different themes. Regions: `banner`, `topbar`, `mobile-nav`, `sidebar` (outer sidebar panel), `content`, `page-header`, `side-panel` (right panel containing the TOC), `toc`, `pagination`, `footer`, `search-entry`, and `assistant-entry` (both cover desktop and mobile).

### Page background

The page background is painted by a fixed `span#background-color` (`span#almond-background-color` in almond), not by `html` or `body`. Change its color with `docs.json` `background.color`; target the element only for effects that configuration cannot express.

### Page content

Page content renders inside `#content` (class `mdx-content`). Body paragraphs render as `span[data-as="p"]`, not `<p>`, so `p` selectors miss them. Set body typography on `#content` so paragraphs and lists inherit it, and restyle headings separately if needed.

### State attributes

| Selector                                                 | Semantics                                                                                 |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `[data-component-part="tab-button"][data-active="true"]` | Active Tab. Inactive buttons keep `data-active="false"`, so `[data-active]` matches both. |
| `.toc-item[data-active]`                                 | Active TOC item or ancestor. Test presence, not `="true"`.                                |
| `.toc-item[data-active-deepest]`                         | The exact active heading                                                                  |
| `.nav-tabs-item[data-active]`                            | Active top-level tab. Dropdown tab variants may not set it.                               |
| `.nav-dropdown-item[data-active]`                        | Active dropdown choice; omitted when inactive                                             |
| `.tree-folder[aria-expanded="true"]`                     | Expanded Tree folder                                                                      |
| `.tree-file[aria-current="true"]`                        | Highlighted Tree file                                                                     |
| `html[data-current-path="/quickstart"]`                  | Current page path, excluding query and hash. Updates on internal navigation.              |
| `.callout[data-callout-type="note"]`                     | One callout type. Values: `note`, `info`, `tip`, `warning`, `check`, `danger`, and `callout` (generic `<Callout>`). |
| `#sidebar-content li[data-active] > a`                   | Active sidebar page link. Bare `li[data-active]` also matches nested group rows that contain the page. |
| `.sidebar-group:has(> li[data-active])`                  | Sidebar group containing the current page. Nested group rows also get `data-active`, so this also matches ancestor groups.     |

A Card's `disabled` prop removes navigation; it does not add a native `[disabled]` attribute. `[data-state="open"]` exists only on primitives that set it.

### Component parts

Use as `[data-component-part="<name>"]` or `[data-component-name="<name>"]`. These are observed hooks without a stability promise.

| Component   | `data-component-part`                                                                                                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Callout     | `callout-icon`, `callout-content`                                                                                                                                                                                           |
| Card        | `card-title`, `card-content`, `card-content-container`, `card-icon` (with `icon`), `card-image` (with `img`), `card-cta` (with `cta`)                                                                                       |
| Tabs        | `tabs-list`, `tab-button`, `tab-content`                                                                                                                                                                                    |
| Tree file   | `tree-file-title`, `tree-file-icon`, `tree-file-highlight-bar`, `tree-file-highlight-bg`                                                                                                                                    |
| Tree folder | `tree-folder-title`, `tree-folder-icon-open`, `tree-folder-icon-closed`, `tree-folder-children-wrapper`, `tree-folder-children-line`, `tree-folder-highlight-bar`, `tree-folder-highlight-bg`, `tree-folder-highlight-tint` |
| Assistant   | `contact-support-button`, `contact-support-icon`, `contact-support-text`                                                                                                                                                    |

| Feature    | `data-component-name`                                                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Directory  | `directory`, `directory-group`, `directory-group-root`, `directory-page`, `directory-card`                                                |
| Mermaid    | `mermaid-container`, `mermaid-controls-wrapper`, `mermaid-fullscreen-modal`, `mermaid-fullscreen-backdrop`, `mermaid-fullscreen-controls` |
| Appearance | `theme-toggle`, `theme-preference-menu`                                                                                                   |
| Media      | `media-actions`                                                                                                                           |
| Sequoia    | `primary-header-button` (Sequoia theme only)                                                                                              |

`.card-group` is a deprecated alias; author `<Columns>` for new content.

### Table of contents

The TOC root `#table-of-contents` also carries `[data-layout-item="toc-content"]`. Parts, as `[data-layout-item="<name>"]`: `toc-title` (the "On this page" heading; its button scrolls to top), `toc-list` (every `ul`, nested ones included), `toc-item` (`li`, also `.toc-item`), `toc-item-link`, `toc-indicator` (themes with a dot marker), `toc-separator`, `toc-actions` (contextual menu with `contextual.display: "toc"`), `toc-button`, `toc-button-icon`, and `toc-button-label`. `toc-button[data-variant]` holds the contextual option ID.

- `toc-item[data-depth]` is 0-based: `"0"` for top-level headings.
- The active item and its ancestors, and their links, get `data-active`. The exact active link gets `aria-current="location"`.
- The root's `data-shell` (`panel`, `fluid`, `stack`), `data-marker` (`none`, `rail`, `arrow`, `dot`), and `data-look` (`default`, `mono`, `quiet`) vary by theme.
- Built-in TOC styles sit in a cascade layer with `:where()`, so unlayered custom CSS overrides them.

### Auth controls

On sites with authentication, the Log In control carries the class `login-link` and the Log Out control carries `logout-link`, in both the navbar and the sidebar. In the navbar the class is on the link itself. In the sidebar it is on the `<li>`, so match clicks with `event.target.closest(".login-link")`. Some sidebar variants use `href="#"`.

### Search

Style the search bar and dialog with `[data-search-item="<block>"]` or `[data-search-item="<block>-<part>"]`. On version 1, these are documented, stable hooks that persist if internal class names change. Version 2 doesn't render them. Blocks: `trigger` (navbar search bar), `backdrop`, `dialog`, `header` (input area; has `data-disabled` when search is unavailable), `filter-list`, `list` (has `data-loading`), `group` (`data-variant` is `recent`, `full-page-search`, or `results`), `item`, and `footer`. Parts include `trigger-icon`, `trigger-label`, `trigger-hint`, `input`, `header-button`, `filter-trigger`, `filter-content`, `filter-item`, `group-title`, `item-icon`, `item-title`, `item-badge`, `item-breadcrumbs`, and `item-description`. State attributes sit on the named element, for example `[data-search-item="item"][data-highlighted]`: `item[data-highlighted]`, `item-icon[data-variant]` (`page`, `section`, `api-playground`), `item-badge[data-method]` (lowercase HTTP method), `filter-trigger[data-variant]` (`product`, `version`, `tab`), `filter-trigger[data-open]`, `filter-trigger[data-active]`, and `filter-item[data-selected]`.

```css
[data-search-item="item"][data-highlighted] [data-search-item="item-title"] {
  color: #0D9373;
}
```

### Conditional and unused hooks

These hooks exist only on some pages: `#header` (page header; prefer `[data-layout-item="page-header"]`), `#feedback-thumbs-up` and `#feedback-thumbs-down` (when thumbs feedback is on), `.nav-anchor` (mint-style anchors), and on API pages `.api-section`, `.api-section-heading`, `.api-section-heading-title`, `.api-section-heading-subtitle`, `.tryit-button`, and `.method-pill`. Language options use `[id^="localization-select-item-"]`, and pagination titles use `[data-component-part="pagination-title"]`. Not rendered on current sites: `#mobile-nav-content`, `.columns`, `.pagination-title`.
