# Configuration reference

Full docs.json settings, snippets, hidden pages, and custom CSS/JS.

## docs.json

The `docs.json` file controls the entire site. Required fields: `theme`, `name`, `colors.primary`, and `navigation`. New sites also set `"version": 2`; see [Theme version](#theme-version).

Minimal valid `docs.json`:

```json
{
  "$schema": "https://mintlify.com/docs.json",
  "theme": "mint",
  "version": 2,
  "name": "Your Docs",
  "colors": {
    "primary": "#3B82F6"
  },
  "navigation": {
    "groups": [
      {
        "group": "Getting started",
        "pages": ["index", "quickstart"]
      }
    ]
  }
}
```

Top-level `description` (string) sets the site overview used for SEO.

### Splitting configuration with `$ref`

Use `$ref` at any level of `docs.json` to load configuration from another JSON file. Useful for splitting large configs or sharing navigation across projects.

```json
{
  "$schema": "https://mintlify.com/docs.json",
  "theme": "mint",
  "version": 2,
  "name": "Your Docs",
  "colors": { "primary": "#3B82F6" },
  "navigation": {
    "$ref": "./navigation.json"
  }
}
```

Rules:
- `$ref` must be a relative path to a `.json` file.
- When `$ref` resolves to an object, sibling keys in the same block take precedence over matching keys in the referenced file.
- When `$ref` resolves to a non-object (e.g., an array), sibling keys are ignored.
- Referenced files can contain their own `$ref` entries, resolved relative to that file.
- Paths must stay within the project root. Circular references cause a build error.

## Complete frontmatter fields

The SKILL.md file lists common frontmatter fields. Here are the supported fields. All fields are optional; if `title` is omitted, Mintlify generates one from the file path (dashes and underscores become spaces, first letter capitalized).

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Page title in navigation and browser tabs. Auto-generated from the path if omitted. |
| `description` | string | Brief description for SEO. Displays under the title. |
| `sidebarTitle` | string | Short title for sidebar navigation. |
| `icon` | string | Lucide, Font Awesome, or Tabler icon name. Also accepts a single emoji, a URL, or a file path. |
| `iconType` | string | Font Awesome icon style: `regular`, `solid`, `light`, `thin`, `sharp-solid`, `duotone`, `brands`. |
| `tag` | string | Label next to page title in sidebar (e.g., "NEW"). |
| `hidden` | boolean | Remove from sidebar. Page still accessible by URL. Also excludes the page from search, sitemaps, external indexing, AI context, and `llms.txt`. To make a page visible again, remove the field entirely. Do not set `false`. |
| `noindex` | boolean | Exclude from site search, sitemaps, search engine indexing, and AI assistant context. Still visible in navigation. |
| `searchable` | boolean | At the page level, only `searchable: false` has an effect: excludes the page from site search and AI assistant context while keeping it indexable externally and visible in navigation. Does not override `hidden: true`. Pages with `searchable: false` still appear in `llms.txt` and `llms-full.txt`. |
| `boost` | number | Multiply the page's in-product search ranking. Values above 1 prioritize, between 0 and 1 de-prioritize. No effect when `searchable: false`. |
| `deprecated` | boolean | Show a "deprecated" label next to the page title. |
| `hideFooterPagination` | boolean | Hide the previous/next navigation links at the bottom of the page. |
| `related` | array or boolean | Related pages shown in the **Related topics** section, or `false` to hide it. Requires the Related pages add-on. |
| `hideApiMarker` | boolean | Hide the HTTP method badge next to the page title in the sidebar. |
| `contextual` | object | Override the site-wide contextual menu (`options`, `display`) for this page. `options: []` disables it. |
| `groups` | string[] | Limit the page to users in specific groups. With authentication, restricts access. With standalone personalization, only controls navigation visibility. Users can still open the page by direct URL. |
| `mode` | string | Page layout: `default`, `custom`, `assistant`. Theme version 1 also has `wide`, `frame`, `center`. |
| `keywords` | array | Search terms for internal search and SEO. |
| `api` | string | API endpoint for interactive playground (e.g., `"POST /users"`). |
| `openapi` | string | OpenAPI endpoint reference (e.g., `"GET /endpoint"`). |
| `url` | string | External URL. Makes the nav entry link externally. |
| `timestamp` | boolean | Override global timestamp setting for this page. |
| `lastUpdatedDate` | string | Explicit "last modified" date (e.g., `"2026-08-13"`). Takes precedence over the Git commit date. |
| `structuredData` | object or array | Custom schema.org JSON-LD entities appended to the page's structured data `@graph` (e.g., `{ "@type": "SoftwareApplication", "name": "Acme CLI" }`). Each entity needs an `@type`. |
| `playground` | string | Per-page API playground display: `interactive`, `simple`, `none`, `auth`. Overrides `api.playground.display`. |
| `public` | boolean | Make this page public on a site with authentication. |
| `asyncapi` | string | AsyncAPI channel reference for a WebSocket page. |
| `rss` | boolean | Generate an RSS feed for a changelog page. |
| `filterTagMatch` | string | Changelog tag filter matching: `any` (default, updates with at least one selected tag plus untagged updates) or `all` (only updates with every selected tag). |
| `thumbnail` | object | Per-page social thumbnail override (see Thumbnails). |
| `canonical`, `robots`, `og:*`, `twitter:*` | string | Page-level SEO meta tags; override `seo.metatags`. Page-level `og:title` also replaces the browser tab and search result title, exactly as written (no site name suffix). |
| `verification` | object | `status`: `verified`, `outdated`, or `not_verified`. `expiresAt`: ISO 8601 date and time when a verified page's verification ends; omit it to stay verified indefinitely. The editor writes this key when someone verifies a page; editing the file directly records no verifier and sends no inbox notification. |
| `metadata` | object | The page's owner and custom properties, written by the editor. |

Any other key is accepted as custom frontmatter (e.g. `product: "API"`).

## Page modes

Control page layout with the `mode` frontmatter field. On theme version 2, `wide`, `frame`, and `center` are removed: those pages use the default layout, and `mint validate` warns about them. To keep one of those layouts on version 2, remove `mode` and add the custom CSS from `https://mintlify.com/docs/customize/upgrade-theme.md#removed-page-modes`, which targets the page through `html[data-current-path]`.

```yaml
# Default: standard layout with sidebar and table of contents
---
title: "Page title"
---

# Wide (version 1): hides table of contents for extra horizontal space
---
title: "Page title"
mode: "wide"
---

# Custom: blank canvas, only top navbar visible
---
title: "Page title"
mode: "custom"
---

# Frame (version 1): like custom but keeps sidebar
---
title: "Page title"
mode: "frame"
---

# Center (version 1): removes sidebar and TOC, centers content (Maple and Almond keep the sidebar)
---
title: "Page title"
mode: "center"
---

# Assistant: full-screen assistant chat replaces page content (requires the assistant enabled)
---
title: "Ask AI"
mode: "assistant"
---
```

## Theme

One of: `mint`, `maple`, `palm`, `willow`, `linden`, `almond`, `aspen`, `sequoia`, `luma`.

### Theme version

`version` (number, `1` or `2`) sits next to `theme`. Every theme has version 2. If `version` is unset, the site renders version 1. New sites get version 2. `themeVersion` is a deprecated alias; if both are set, `version` wins. On any site, `mint validate` and `mint dev` warn when `version` is a version the theme doesn't have, and the site renders version 1.

```json
{
  "theme": "mint",
  "version": 2
}
```

To move an existing site to version 2, run `mint upgrade` instead of setting `version` by hand; see SKILL.md under Theme versions. Version 2 changes components, page modes, and custom CSS hooks. On a version 2 `linden` site the default font is JetBrains Mono; version 1 uses Paper Mono.

| Theme | Character |
|-------|-----------|
| `mint` | Classic layout: tabs in the top bar, navigation sidebar, table of contents |
| `maple` | Modern, clean, good for AI/SaaS |
| `palm` | Full-width layout, navigation and settings in the sidebar, for large product docs |
| `willow` | Content on a card, serif headings, focused reading |
| `linden` | Retro terminal, monospace, guide-lined navigation tree |
| `almond` | Content in a floating card beside the sidebar |
| `aspen` | Logo, tabs, and sidebar aligned, for complex navigation |
| `sequoia` | Blueprint grid, square corners, hairline dividers, numbered table of contents |
| `luma` | Soft, rounded navigation with centered tabs |

## Colors

```json
"colors": {
  "primary": "#3B82F6",
  "light": "#F8FAFC",
  "dark": "#0F172A"
}
```

- `primary` (required): Main color, generally for emphasis in light mode.
- `light`: Color for emphasis in dark mode.
- `dark`: On theme version 1, color for buttons and hover states. On theme version 2, buttons, the navbar call to action, and the banner use `primary` in light mode and `light` in dark mode; `dark` is available to custom CSS as `--primary-dark`.

All values must be hex codes starting with `#`.

## Logo

```json
"logo": {
  "light": "/logo/light.svg",
  "dark": "/logo/dark.svg",
  "href": "https://example.com"
}
```

`logo.href` accepts an absolute URL or a relative path starting with `/` (for example, `/quickstart`). If omitted, the logo links to the homepage (or the current locale's first page).

## Favicon

Single file or light/dark variants:

```json
"favicon": "/favicon.ico"
```

```json
"favicon": {
  "light": "/favicon.png",
  "dark": "/favicon-dark.png"
}
```

## Icons

```json
"icons": {
  "library": "lucide"
}
```

Options: `"fontawesome"` (default), `"lucide"`, or `"tabler"`. You can only use one library per project. Individual icons can still use a single emoji, a URL, or a file path regardless of this setting.

## Fonts

```json
"fonts": {
  "family": "Inter"
}
```

Google Fonts load automatically by family name. For custom fonts:

```json
"fonts": {
  "family": "CustomFont",
  "source": "/fonts/CustomFont.woff2",
  "format": "woff2",
  "weight": 400
}
```

Or set separate heading and body fonts. Don't mix this form with top-level `family`; the top-level form wins and `heading` and `body` are dropped.

```json
"fonts": {
  "heading": { "family": "HeadingFont", "weight": 700 },
  "body": { "family": "BodyFont", "weight": 400 }
}
```

## Appearance

```json
"appearance": {
  "default": "system",
  "strict": false
}
```

- `default`: `"system"`, `"light"`, or `"dark"`.
- `strict`: Set `true` to hide the light/dark mode toggle.

## Background

```json
"background": {
  "image": {
    "light": "/bg-light.svg",
    "dark": "/bg-dark.svg"
  },
  "decoration": "gradient",
  "color": {
    "light": "#FFFFFF",
    "dark": "#000000"
  }
}
```

- `decoration`: `"gradient"`, `"grid"`, or `"windows"`.

On theme version 2, `image` (one image, or `light` and `dark`) is fixed at the top right behind the page, and without `color` the background is a gray tinted with the primary color.

## Styling

```json
"styling": {
  "eyebrows": "breadcrumbs",
  "latex": true,
  "codeblocks": {
    "theme": {
      "light": "github-light",
      "dark": "github-dark"
    }
  }
}
```

- `eyebrows`: `"section"` (default) or `"breadcrumbs"`.
- `latex`: Override automatic LaTeX detection.
- `codeblocks`: `"system"` (default), `"dark"`, or an object: `theme` (one Shiki theme name, or `{ "light": ..., "dark": ... }`) and optional `languages.custom` (paths to Shiki language JSON files).

## Navbar

```json
"navbar": {
  "links": [
    {
      "label": "Community",
      "href": "https://example.com/community"
    },
    {
      "type": "github",
      "href": "https://github.com/example/repo"
    }
  ],
  "primary": {
    "type": "button",
    "label": "Get Started",
    "href": "https://example.com/start"
  }
}
```

Link types: omit `type` for standard text link, `"github"` for repo with star count, `"discord"` for server with online count.

Primary button types: `"button"`, `"github"`, `"discord"`.

Link and button `href` values accept an absolute URL or a relative path starting with `/`. For `github`, use a GitHub repository URL. For `discord`, use a Discord invite URL.

## Footer

```json
"footer": {
  "socials": {
    "x": "https://x.com/example",
    "github": "https://github.com/example",
    "linkedin": "https://linkedin.com/company/example"
  },
  "links": [
    {
      "header": "Resources",
      "items": [
        { "label": "Blog", "href": "https://example.com/blog" }
      ]
    }
  ]
}
```

`footer.links`: 1–4 columns; each needs at least one item (`label`, `href`); `header` is optional.

Valid social keys: `x`, `website`, `facebook`, `youtube`, `discord`, `slack`, `github`, `linkedin`, `instagram`, `hacker-news`, `medium`, `telegram`, `bluesky`, `threads`, `reddit`, `podcast`.

## Banner

```json
"banner": {
  "content": "Version 2.0 is live! [Learn more](/changelog)",
  "dismissible": true,
  "type": "info",
  "color": {
    "light": "#7C3AED",
    "dark": "#5B21B6"
  }
}
```

- `content` (required): Supports basic Markdown (links, bold, italic). Custom components are not supported.
- `dismissible`: Show a close button. Stays hidden for a user until content changes. Default: `false`.
- `type`: Background style. `"info"` (primary color, default), `"warning"` (amber), `"critical"` (red).
- `color`: Custom background hex. Overrides `type`. Object with optional `light` and `dark` hex keys; a bare hex string is invalid. On theme version 1, banner text is white, so choose a dark enough background. On theme version 2, the color tints the banner and the text is a darker shade of the same hue.

Language-specific banners can be set inside the `navigation.languages` entries.

## Variables

Global content variables substituted at build time using `{{variableName}}` syntax in MDX files.

```json
"variables": {
  "apiVersion": "v2",
  "baseUrl": "https://api.example.com"
}
```

Keys can contain letters, digits, `_`, `-`, and `.`; use camelCase, because `mint broken-links` reports a parse error for pages that use a hyphenated name. Keys are case-sensitive: a placeholder must match a key exactly. Values are plain strings; HTML tags in values are stripped. Use in the content of any page or snippet, but not in frontmatter such as `title` and `description`:

```mdx
The current API version is {{apiVersion}}.
```

An undefined placeholder does not fail the build: it renders as literal text on the published site. Run `mint validate` to find undefined variables before publishing.

## Redirects

```json
"redirects": [
  {
    "source": "/old-page",
    "destination": "/new-page",
    "permanent": true
  }
]
```

When a request matches more than one redirect, Mintlify uses exact `source` matches first, then partial wildcard matches (such as `/old/article-*`), then other wildcard matches. Within each step, the first matching entry in the array wins, so list specific sources before broader ones. Each source can contain only one wildcard; sources with more than one are skipped. A partial wildcard matches within a single path segment. Sources don't support regular expressions: `*` is the only wildcard character.

Sources can be file paths ending in an extension such as `.js`, `.css`, `.json`, or `.png`: `{ "source": "/images/legacy/:slug*", "destination": "/images/:slug*" }`. If a file exists at the source path, Mintlify serves the file instead of redirecting.

## Metadata

```json
"metadata": {
  "timestamp": true
}
```

Shows "Last modified on [date]" on all pages. Override per-page with `timestamp` frontmatter.

Date precedence: (1) the page's `lastUpdatedDate` frontmatter, (2) the date of the last Git commit that modified the page (GitHub/GitLab projects), (3) the most recent deployment timestamp. Set `lastUpdatedDate` when Git history doesn't reflect when content changed (e.g., imported or synced content).

## Interaction

```json
"interaction": {
  "drilldown": false
}
```

Controls whether clicking a navigation group navigates to its first page (`true`) or only expands/collapses (`false`). On theme version 1, only the Mint theme drills down by default. On theme version 2, clicking a closed group that doesn't hold the current page goes to its first page unless `drilldown` is `false` (in the mobile drawer, only when it is `true`).

## SEO

```json
"seo": {
  "metatags": {
    "canonical": "https://docs.example.com",
    "og:locale": "en_US"
  },
  "indexing": "navigable",
  "paths": [
    {
      "path": "guides/v1",
      "metatags": { "robots": "noindex" }
    }
  ]
}
```

- `indexing`: `"navigable"` (only nav pages) or `"all"` (every page including hidden).
- `paths`: Folder-scoped meta tags. Each entry has `path` (folder relative to docs root, no leading or trailing slash, unique) and `metatags` (non-empty string values). Precedence: `seo.metatags` < matching `seo.paths` (longer path wins) < page frontmatter. Paths match page URLs, so language folders need their own entries (`guides/v1` doesn't apply to `es/guides/v1`). Mintlify ignores a `canonical` key in `paths` entries.

Under `seo`, `trailingSlash: true` emits trailing-slash URLs in canonicals, the sitemap, and links, and `organization` sets the JSON-LD organization entity.

## Markdown for AI agents

```json
"markdown": {
  "instructions": ["Use the acme CLI for setup."],
  "schema": true
}
```

- `instructions`: String or array, appended to every page served as Markdown to AI agents.
- `schema`: Include the part of the OpenAPI or AsyncAPI spec that the page documents in API pages served as Markdown. Default: `true`. GraphQL reference pages always include their schema details (arguments, return types, fields) in Markdown, and query and mutation pages also include an `Examples` section (operation, required variables, sample response); `schema` does not affect them.

## Search

```json
"search": {
  "prompt": "Search documentation..."
}
```

## Contextual menu

```json
"contextual": {
  "options": ["copy", "chatgpt", "claude", "cursor", "vscode"],
  "display": "header"
}
```

- `options` (required): First item is the default action. Built-in values: `"assistant"`, `"copy"`, `"view"`, `"download-pdf"`, `"download-spec"`, `"chatgpt"`, `"claude"`, `"perplexity"`, `"grok"`, `"aistudio"`, `"devin"`, `"windsurf"` (labeled "Open in Devin Desktop"), `"mcp"`, `"add-mcp"`, `"cursor"`, `"vscode"`, `"devin-mcp"`. Custom objects accepted with `title`, `description`, `icon`, and `href` fields.
- `display`: Where to show the menu. `"header"` or `"toc"`. Defaults to `"toc"` on Willow with `"version": 2`, otherwise `"header"`.

## Thumbnails

```json
"thumbnails": {
  "preset": "headline",
  "appearance": "light",
  "surface": "brand",
  "background": "/images/thumbnail-bg.svg",
  "fonts": {
    "family": "Inter"
  },
  "eyebrow": {
    "source": "tab",
    "style": "bar",
    "color": "#FDE68A"
  }
}
```

- `preset`: Layout. `"classic"` (logo top left), `"headline"` (title at the top, logo bottom right), or `"minimal"` (centered text above a logo panel). Default: unset, which renders the original layout (not a preset). With a preset, the eyebrow always uses a monospace font. On `"version": 2`, the presets are `"ruled"` (default), `"split"`, `"sheet"`, or `"frame"`, and any other value renders `"ruled"`.
- `appearance`: `"light"` or `"dark"`. Default: the site color scheme; on version 2, `appearance.default` if it is `"light"` or `"dark"`, otherwise light (with a `background` image, light or dark from the primary color).
- `surface`: Background style for preset thumbnails; only applies when `preset` is set. `"brand"` (default) tints the background and glow with the primary color hue, or uses `background.color` if set. `"neutral"` uses the site background color with no glow. Ignored on version 2.
- `background`: Image path or absolute URL. On preset thumbnails, it replaces the `surface` background and glow. On version 2, it fills the card and the layout drops its lines, bars, frame, and panels.
- `fonts.family` (required for a single font; omit when you use `fonts.heading` and `fonts.body`): Google Fonts family name, or the name of a self-hosted font. `fonts.source`: URL or path to a self-hosted font file. `fonts.format`: `"woff"`, `"ttf"`, or `"otf"`; required with `source` (`woff2` is not supported). If the font fails to load, thumbnails use the default font. On version 2, unset `fonts` falls back to the site `fonts`, then the theme's fonts (Almond, Linden, Willow), then Inter.
- `eyebrow.source`: Navigation level whose name appears above the title: `"group"` (default), `"tab"`, `"dropdown"`, `"anchor"`, `"language"`, `"product"`, `"version"`, `"item"`, or `"none"` to hide it. Falls back to the group name when the page is not inside that level.
- `eyebrow.style`: `"plain"`, `"bar"`, or `"pill"` on preset thumbnails. Default: `"bar"` for `classic`, `"pill"` for `headline`, `"plain"` for `minimal`. Ignored on version 2.
- `eyebrow.color`: Hex color on preset thumbnails. Default: derived from theme colors.

To override thumbnails for one page, add a `thumbnail` object to the page frontmatter. To override them for a section, add `thumbnail` to a group, tab, anchor, dropdown, product, version, language, or menu item in `docs.json`. An override accepts `preset`, `appearance`, `surface`, `background`, and `eyebrow`. In an override, `eyebrow` is the literal text shown above the title (`""` hides it), and `background: ""` removes an inherited image. Eyebrow `source`, `style`, and `color` are site-wide only. Mintlify resolves each key separately: page frontmatter first, then the nearest navigation section that sets it, then `thumbnails`. Invalid override values are ignored.

```yaml
---
title: "Webhooks"
thumbnail:
  preset: minimal
  eyebrow: "API Reference"
---
```

Preview a page's thumbnail locally with `mint og` (see the CLI reference).

## Error handling

```json
"errors": {
  "404": {
    "redirect": true,
    "title": "Page not found",
    "description": "This page doesn't exist."
  }
}
```

## API configuration

The `api` key configures OpenAPI and AsyncAPI sources, the API playground, code examples, and MDX API pages. For every field, see "API settings" in `reference/api-docs.md`.

## Integrations

```json
"integrations": {
  "ga4": { "measurementId": "G-XXXXXXXXXX" },
  "gtm": { "tagId": "GTM-XXXXX" },
  "posthog": { "apiKey": "phc_xxx", "apiHost": "https://app.posthog.com" },
  "amplitude": { "apiKey": "xxx" },
  "mixpanel": { "projectToken": "xxx" },
  "segment": { "key": "xxx" },
  "clarity": { "projectId": "xxx" },
  "fathom": { "siteId": "xxx" },
  "hotjar": { "hjid": "xxx", "hjsv": "xxx" },
  "logrocket": { "appId": "xxx" },
  "heap": { "appId": "xxx" },
  "pirsch": { "id": "xxx" },
  "plausible": { "domain": "xxx", "server": "optional" },
  "hightouch": { "writeKey": "xxx", "apiHost": "optional" },
  "clearbit": { "publicApiKey": "xxx" },
  "intercom": { "appId": "xxx" },
  "frontchat": { "snippetId": "xxx" },
  "telemetry": { "enabled": true },
  "onetrust": { "domainScript": "xxx" },
  "transcend": { "bundleId": "xxx" },
  "cookies": { "key": "consent_key", "value": "accepted" }
}
```

PostHog `cookieless` tracks visitors without cookies or browser storage: `"always"` (every visitor) or `"on_reject"` (visitors without cookie consent), e.g. `"posthog": { "apiKey": "phc_xxx", "cookieless": "on_reject" }`. Cookieless mode must also be on in the PostHog project settings.

## Reusable snippets

Store reusable content in the `/snippets/` directory. Snippet files must be `.mdx`, `.md`, `.jsx`, or `.tsx`. You cannot import `.json` or `.yaml` files directly. Keep data in a `.jsx` snippet with a named export, or generate one from a JSON or YAML source.

### What counts as a snippet

- Any `.mdx`, `.md`, `.jsx`, or `.tsx` file in `/snippets/` is a snippet, even when nothing imports it.
- A `.jsx` or `.tsx` file is a component snippet wherever it lives.
- When another file imports a Markdown documentation page, Mintlify publishes that file as a snippet and drops its standalone page. Put shared content in a separate file to keep the page available.

### Import rules

- Import with a path that starts with `/` (from the project root) or with `./` or `../`. Other paths are treated as packages.
- Render the import as a tag whose name starts with an uppercase letter. A lowercase tag is treated as an HTML element.
- Use a default import for Markdown snippets. For a JSX snippet, export a named arrow function and import it by name.
- Pass props as attributes on the tag, and read them as `{name}` in an `.mdx` snippet or as function arguments in a component snippet.

### Placing and reusing snippets

- Put the snippet tag on its own line, between blocks. The web editor shows a snippet as a block, so don't place one in the middle of a sentence. Use a component snippet or a variable for a short phrase.
- Make a snippet when the same content appears on more than one page and should stay identical. Repeat a short sentence that is likely to differ between pages, and don't wrap one page's content in a snippet.

### MDX snippets

```mdx
<!-- snippets/prerequisites.mdx -->
Before you begin, make sure you have:
- Node.js 18+
- A Mintlify account
```

Import in any page:

```mdx
import Prerequisites from "/snippets/prerequisites.mdx";

<Prerequisites />
```

### JSX components

```jsx
// snippets/counter.jsx
export const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
};
```

Import in any page using the root-relative path to the file:

```mdx
import { Counter } from "/snippets/counter.jsx";

<Counter />
```

JSX components can live in any directory, not just `/snippets/`. Snippets can import other snippets; declare each import in the file that uses it, because page-level imports don't apply inside imported snippets.

### npm packages

To import React components from npm packages, add a `packages` key to `docs.json` (an empty object turns it on), a `package.json` listing every imported package under `dependencies` (including `react` and `react-dom`), and a committed `package-lock.json` or `pnpm-lock.yaml` next to `docs.json`. Deployments with `packages` fail on sites that use authentication or personalization, including their previews. Previews restricted with organization authentication or a password on other sites deploy without package components. While `packages` is in use, you can't turn on authentication, personalization, or preview access restrictions.

```json
"packages": {
  "css": ["@acme/ui/dist/styles.css"],
  "provider": "/snippets/provider.jsx",
  "registries": { "@acme": "https://npm.acme.com/" },
  "ssr": true
}
```

All fields are optional. `css` lists compiled stylesheets inside installed packages. `provider` points to a snippet that exports a `Provider` component, which wraps each package component separately. `registries` maps npm scopes to registry URLs. `ssr` (default `true`) renders package components to HTML at deploy time. Place package components on their own lines, and pass functions, arrays, objects, or JSX props through a wrapper component in a snippet.

### Data snippets

Export structured data from a `.jsx` snippet and render it with a `.jsx` snippet to keep tables, lists, or cards in sync across pages.

```jsx
// snippets/sdk-components.jsx
export const sdkComponents = [
  { name: "CardForm", version: "2.4.0", status: "Stable" },
  { name: "PinReveal", version: "1.9.2", status: "Beta" }
];
```

```mdx
import { sdkComponents } from "/snippets/sdk-components.jsx";
import { ComponentsTable } from "/snippets/components-table.jsx";

<ComponentsTable rows={sdkComponents} />
```

MDX expressions (imported variables like `{myName}` and inline expressions like `{1 + 1}`) are evaluated client-side. Their values are absent from a page's initial HTML and from offline exports. Crawlers, LLMs, and other tools that do not run JavaScript do not see them. Write values as plain text when they must be visible in those situations.

## Hidden pages

Set `hidden: true` in frontmatter to remove from sidebar. Page remains accessible by URL.

```yaml
---
title: "Internal reference"
hidden: true
---
```

Or omit the page from `docs.json` navigation entirely. The two approaches differ for external search engines: `hidden: true` adds a `noindex` meta tag to the page, while leaving the page out of `docs.json` only removes it from `sitemap.xml`, so a crawler that finds the URL elsewhere can still index it. Add `hidden: true` or `noindex: true` to the frontmatter when you need the meta tag.

## .mintignore

Exclude files completely from the published docs. Place `.mintignore` in the docs root. Uses `.gitignore` syntax. In a multi-repo project, each source's `.mintignore` excludes only that source's files.

```
drafts/
*.draft.mdx
private-notes.md
**/internal/**
!important.mdx
```

Files in `.mintignore` are not published, not indexed, and not accessible by URL.

## Custom CSS and JavaScript

### CSS

Add `.css` files to your repository. Class names become available in all MDX files.

```css
/* styles.css */
[data-layout-item="navbar"] {
  background: #fffff2;
}
```

Version 1 and version 2 render different hooks: on version 1 this is `#navbar`. Check `version` and see `reference/customization/selectors.md`.

Built-in Tailwind CSS v3 classes are available, including arbitrary values (e.g., `w-[350px]`) and variants (`sm:`, `hover:`, `dark:`). All built-in components except Banner, MDX, Visibility, RequestExample, ResponseExample, Color.Row, and Color.Item accept a `className` prop. Write class names out in full: Mintlify generates CSS only for class names found in the page source, so runtime-assembled names produce no CSS. Avoid the inline `style` prop; it can cause layout shift on page load.

To style one page without a global `.css` file, add a `<style>` block whose child is a static template literal. Mintlify scopes every selector in the block to the page's content area, so rules do not affect navigation, the sidebar, or other pages. Allowed at-rules are `@media`, `@supports`, `@container`, and `@keyframes` named `page-` followed by letters, digits, `_`, or `-`; reference a keyframe from `animation` or a Tailwind arbitrary class such as `animate-[page-pulse_2s_infinite]`. Mintlify drops other at-rules (such as `@import` and `@font-face`), selectors that start with a combinator (`>`, `+`, `~`) or use `&`, `url()`, `image-set()` and other resource-loading declarations, `position: fixed`, `!important` inside keyframes, and attributes on `<style>`. It removes the whole block if the CSS is not a plain template literal (for example, it uses `${}` or a variable).

````mdx
<style>{`
  .pricing-callout {
    border-left: 4px solid #0D9373;
    padding-left: 1rem;
  }

  @keyframes page-pulse {
    from { opacity: 1; }
    to { opacity: 0.3; }
  }
`}</style>

<div className="pricing-callout">Prices shown in USD.</div>

<div className="animate-[page-pulse_1s_ease-in-out_infinite_alternate]">Live</div>
````

Inline SVGs in a page can use SMIL animation elements: `<animate>`, `<animateTransform>`, `<animateMotion>`, `<set>`, and `<mpath>`. Mintlify removes a SMIL element entirely if its `attributeName` targets `href`, `xlink:href`, `src`, `style`, or an `on*` attribute; if `values`, `from`, `to`, or `by` contains `javascript:`, `vbscript:`, or `data:`; if its `href` or `xlink:href` is anything other than a same-document `#fragment`; or if it has an `on*` attribute, an expression attribute, or a spread attribute. Animate presentation attributes such as `fill`, `opacity`, `transform`, `x`, or `d` with static string values.

````mdx
<svg width="40" height="40" viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="8" fill="currentColor">
    <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />
  </circle>
</svg>
````

### JavaScript

Any `.js` file in the content directory is included globally on all pages.
