# Components reference

Full syntax and props for all Mintlify components.

## Theme versions

Check `theme` and `version` in `docs.json` first. A site with `"version": 2` renders theme version 2; every other site renders version 1. Props marked **(version 2)** below only take effect on version 2, and version 1 ignores them. Props and components marked **(version 1)** are ignored or don't render on version 2.

On version 2, these components render only their content, or nothing: `<Tip>`, `<CardGroup>`, `<Tile>`, `<View>`, `<GitHub>`, `<SnippetGroup>`, `<Param>`, `<ApiPlayground>`, and `<Popup>`. The replacements are in SKILL.md under Theme versions. When you don't know the version, use components that render on both, such as `<Columns>`, `<Check>`, `<Note>`, and `<Tabs>`. On a version 2 site, `mint validate` reports components, props, and values that version 2 doesn't support, and `mint validate --fix` applies the safe replacements.

## Styling with className

All built-in components accept a `className` prop (string) except Banner, MDX, Visibility, RequestExample, ResponseExample, Color.Row, and Color.Item. Mintlify merges your classes with the component's own styles. Use Tailwind CSS v3 classes, including arbitrary values such as `w-[350px]`, or class names defined in a custom CSS file. Write class names out in full. Mintlify generates CSS only for class names found in the page source, so runtime-assembled names like `` bg-${color}-500 `` produce no CSS. On `<Tab>`, `className` styles the tab's content panel, not its label in the tab bar.

Component `title` props (for example on Accordion, Step, and Tab) support inline Markdown formatting such as `**bold**`, `_italic_`, and `` `code` ``. Only Step titles render links; other titles show link text as plain text.

## Callouts

Styled alert boxes for important information.

```mdx
<Note>Supplementary information, safe to skip.</Note>
<Info>Helpful context such as permissions or prerequisites.</Info>
<Warning>Potentially destructive actions or important caveats.</Warning>
<Check>Success confirmation or completed status.</Check>
<Danger>Critical warnings about data loss or breaking changes.</Danger>
```

Custom callout with icon and color:

```mdx
<Callout icon="key" color="#FFC107" iconType="regular">
  Custom callout with specific icon and color.
</Callout>
```

Don't write `<Tip>`: on version 2 it renders only its content, without the callout. Use `<Check>` or `<Note>`. On version 2, callouts ignore `color`, and all callouts accept a plain text `title`: `<Warning title="Back up your files">...</Warning>`. Without a `title`, typed callouts (`Note`, `Info`, `Check`, `Warning`, `Danger`) show their type name as a visible title, and a `<Callout>` with an `icon` renders its body in the title.

## Banner

Not an MDX component. A site-wide announcement banner configured via the `banner` field in `docs.json`. See `./configuration.md`.

## Accordions

Expandable/collapsible content sections.

```mdx
<Accordion title="Click to expand" icon="star" defaultOpen={false}>
  Hidden content revealed on click.
</Accordion>
```

Group multiple accordions:

```mdx
<AccordionGroup>
  <Accordion title="First section">Content one.</Accordion>
  <Accordion title="Second section">Content two.</Accordion>
</AccordionGroup>
```

Props:
- `title` (string, required): Header text.
- `description` (string): Detail text below title.
- `defaultOpen` (boolean, default: false): Initially expanded.
- `icon` (string): Icon name.
- `iconType` (string): Font Awesome style.

## Cards

Visual containers with titles, icons, and optional links.

```mdx
<Card title="Card title" icon="rocket" href="/quickstart">
  Card description text.
</Card>
```

```mdx
<Card
  title="With image"
  img="/images/example.png"
  href="/guide"
  cta="Read guide"
  horizontal
>
  Card with image and custom CTA.
</Card>
```

Props:
- `title` (string): Card title.
- `type` (string, version 1): Callout-style theme: `info`, `warning`, `note`, `tip`, `check`, `danger`. Sets background, border, and default icon.
- `disabled` (boolean): Remove the link and disable the CTA.
- `icon` (string): Icon name.
- `iconType` (string): Font Awesome style.
- `color` (string): Hex color for icon.
- `href` (string): Link destination.
- `horizontal` (boolean): Compact horizontal layout.
- `img` (string): Image URL or path for top of card.
- `cta` (string): Custom action button text. On version 2, only the CTA link is clickable, and it ends with an external-link arrow when `href` is an absolute URL.
- `arrow` (boolean, version 1): Show link arrow. On version 2, use `cta` instead.
- `variant` (string, version 2): `background` (default), `plain`, or `separator`, for a card outside `<Columns>`. `separator` needs a vertical card with an icon.

On version 2, a card doesn't show `icon` and `img` together, and a `horizontal` card shows its image as a cropped thumbnail beside the text.

## Columns

Multi-column responsive grid layout. Use with Cards or other content.

```mdx
<Columns cols={3}>
  <Card title="First" icon="one">Content</Card>
  <Card title="Second" icon="two">Content</Card>
  <Card title="Third" icon="three">Content</Card>
</Columns>
```

Props:
- `cols` (number, default: 2): Number of columns, 1-4. On version 2, at most two columns show in a container narrower than 672px.
- `joined` (boolean, version 2): One shared surface with dividers between cards. A joined group always uses the `background` variant.
- `variant` (string, version 2): `background` (default), `plain`, or `separator`. Every card in the group takes it.

Use `<Columns>`, not `<CardGroup>`: on version 2, `<CardGroup>` renders only its cards, without the grid. `mint validate --fix` on a version 2 site renames it.

## Steps

Numbered step-by-step procedures.

```mdx
<Steps>
  <Step title="Install the CLI">
    ```bash
    npm i -g mint
    ```
  </Step>
  <Step title="Create your project">
    ```bash
    mint new my-docs
    ```
  </Step>
  <Step title="Start development server">
    ```bash
    mint dev
    ```
  </Step>
</Steps>
```

Steps props:
- `titleSize` (string, default: "p"): Size of all step titles: `"p"`, `"h2"`, `"h3"`, or `"h4"`.
- `variant` (string, version 2): `timeline` (default) or `divided` (steps separated by lines, with zero-padded numbers).
- `marker` (string, version 2): For a timeline: `box` (default), `circle`, `dot`, or `number`.
- `line` (string, version 2): For a timeline: `solid` or `dashed`.
- `background` (version 2): Background for a divided list.
- `start` (number, version 2): The first step's number.

Unknown version 2 values fall back to the defaults.

Step props:
- `title` (string, required): Step title. Supports inline Markdown, including links such as `[quickstart](/quickstart)`.
- `icon` (string): Icon name.
- `iconType` (string): Font Awesome style.
- `stepNumber` (number): Override automatic numbering.
- `titleSize` (string, default: "p"): `"p"`, `"h2"`, `"h3"`, or `"h4"`.
- `id` (string): Custom anchor ID.
- `noAnchor` (boolean, default: false): Hide the step's anchor link.
- `description` (string, version 2): A line under the step's title.

## Tabs

Switchable tabbed content sections.

```mdx
<Tabs>
  <Tab title="npm">
    ```bash
    npm install package-name
    ```
  </Tab>
  <Tab title="yarn">
    ```bash
    yarn add package-name
    ```
  </Tab>
</Tabs>
```

Tabs props:
- `defaultTabIndex` (number, default: 0): Index of the initially selected tab.
- `sync` (boolean, default: true): Sync tab selection with other tabs and code groups with matching titles.
- `borderBottom` (boolean): Add bottom border and padding.

Tab props:
- `title` (string, required): Tab name.
- `id` (string): Custom anchor ID. Defaults to `title`.
- `icon` (string): Icon name.
- `iconType` (string): Font Awesome style.

## Code groups

Tabbed code examples in multiple languages. Tabs sync with `<Tabs>` components that have matching titles.

````mdx
<CodeGroup>

```javascript example.js
const greeting = "Hello, world!";
console.log(greeting);
```

```python example.py
greeting = "Hello, world!"
print(greeting)
```

</CodeGroup>
````

For dropdown style instead of tabs:

```mdx
<CodeGroup dropdown>
  ...code blocks...
</CodeGroup>
```

Code fence options that differ by version:

- `inline` (version 2): ` ```bash inline ` (or `inline` on `<CodeBlock>`) puts the copy and other buttons beside the code instead of in a header. A title, an icon, or `expandable` turns it off. Version 1 treats the word as part of the title.
- `lines="false"` and `wrap="false"` turn the option off on version 2. Version 1 reads them as on, so omit the option instead of setting it to `false` when the version is unknown.
- `<SnippetGroup>` (version 1) renders its code blocks without the group on version 2; use `<CodeGroup>`.

## Expandables

Show/hide nested properties. Primarily used in API documentation.

```mdx
<Expandable title="properties" defaultOpen={false}>
  <ResponseField name="id" type="string">Unique identifier.</ResponseField>
  <ResponseField name="name" type="string">Display name.</ResponseField>
</Expandable>
```

Props:
- `title` (string): Toggle label.
- `defaultOpen` (boolean, default: false): Initially expanded.

## Fields

Document API parameters and response structures.

`<Param>` (version 1) renders only its description on version 2; use `<ParamField>`.

### ParamField

```mdx
<ParamField query="limit" type="number" required default="10" placeholder="1-100">
  Maximum number of results to return.
</ParamField>

<ParamField body="email" type="string" required>
  User email address.
</ParamField>

<ParamField header="Authorization" type="string" required>
  Bearer token for authentication.
</ParamField>
```

Props:
- Location prop: `query`, `path`, `body`, or `header`. The prop name is the parameter location, and its value is the parameter name.
- `type` (string): `number`, `string`, `boolean`, `object`. Append `[]` for arrays.
- `required` (boolean): Mark as required.
- `deprecated` (boolean): Mark as deprecated.
- `default` (any): Default value.
- `placeholder` (string): Playground input placeholder.
- `pre` (string[]): Labels shown before the parameter name.
- `post` (string[]): Labels shown after the parameter name.

### ResponseField

```mdx
<ResponseField name="user_id" type="string" required>
  Unique user identifier.
</ResponseField>

<ResponseField name="data" type="object">
  <Expandable title="properties">
    <ResponseField name="id" type="string">Record ID.</ResponseField>
    <ResponseField name="status" type="string">Current status.</ResponseField>
  </Expandable>
</ResponseField>
```

Props:
- `name` (string, required): Field name.
- `type` (string, required): Field type.
- `required` (boolean): Required indicator.
- `deprecated` (boolean): Deprecation flag.
- `default` (string): Default value.
- `pre` (string[]): Labels rendered before the field name.
- `post` (string[]): Labels rendered after the field name.

## Request and response examples

Display code examples in the right sidebar on API pages.

````mdx
<RequestExample>

```bash cURL
curl --request POST \
  --url https://api.example.com/users \
  --header 'Authorization: Bearer TOKEN'
```

```python Python
import requests
response = requests.post(
    "https://api.example.com/users",
    headers={"Authorization": "Bearer TOKEN"}
)
```

</RequestExample>

<ResponseExample>

```json 200
{
  "id": "usr_123",
  "status": "active"
}
```

</ResponseExample>
````

Add `dropdown` to `<RequestExample>` or `<ResponseExample>` to show a language dropdown instead of tabs. The sidebar example panel has a fixed width that you cannot configure. For a code example that spans the full content width, use a regular code block or `<CodeGroup>` in the main content instead.

## Frames

Styled container for images with optional captions.

```mdx
<Frame caption="Dashboard overview">
  <img src="/images/dashboard.png" alt="Dashboard showing analytics overview" />
</Frame>
```

Props:
- `caption` (string): Text below image. Supports Markdown on version 1; on version 2, only links, bold, italic, and inline code.
- `hint` (string): Text above image.

## Icons

Display icons inline.

```mdx
<Icon icon="rocket" size={24} color="#3B82F6" />

Text with <Icon icon="check" iconType="solid" /> inline icon.

<Icon src="/images/my-icon.svg" />
```

Props (one of `icon` or `src` is required):
- `icon` (string): Font Awesome, Lucide, or Tabler icon name (matching `icons.library`), or a single emoji.
- `src` (string): Path to an image in the project or an external image URL. Use instead of `icon` for custom images.
- `iconType` (string): Font Awesome style.
- `size` (number): Pixel size.
- `color` (string): Hex color. Not applied to emoji icons.

## Tooltips

Hover-triggered contextual help.

```mdx
<Tooltip tip="Application Programming Interface" headline="API">
  API
</Tooltip> requests are sent over HTTPS.
```

Props:
- `tip` (string, required): Tooltip text.
- `headline` (string): Text above tip.
- `cta` (string, version 1): Call-to-action link text.
- `href` (string, version 1): Link URL (required if using `cta`). On version 2, put the link in the text next to the tooltip, or make the trigger itself a link.
- `iconPosition` (string, version 2): Info icon position: `right` (default), `left`, or `none`.

On version 2, a tooltip whose trigger text contains a link doesn't show.

## Links

On version 2, links to other sites end with an external-link arrow and open in a new tab. `iconPosition` (version 2) on `<a>` moves or hides that arrow: `right` (default), `left`, or `none`. Internal links have no icon.

## Badge

Inline labels and status indicators.

`color` and `size` values differ by theme version. A version 1 value on a version 2 site renders the default grey badge.

Version 2:

```mdx
<Badge color="success" icon="check">
  Active
</Badge>
```

- `color` (string, default: "grey"): `grey`, `violet`, `sky`, `teal`, `plum`, `crimson`, or the alert colors `info`, `success`, `warning`, `destructive`, which bring their own icon.
- `type` (string): `default` (neutral background, tinted icon; default for the first six colors) or `color` (tinted background and text; default for alert colors).
- `size` (string, default: "inline"): `inline` or `base`.
- `icon` (string): Icon name. `iconType` sets the Font Awesome style.

Version 1:

```mdx
<Badge color="green" size="md" shape="pill" icon="check">
  Active
</Badge>
```

- `color` (string, default: "gray"): `gray`, `blue`, `green`, `yellow`, `orange`, `red`, `purple`, `white`, `surface`, `white-destructive`, `surface-destructive`.
- `size` (string, default: "md"): `xs`, `sm`, `md`, `lg`.
- `shape` (string, default: "rounded"): `rounded`, `pill`.
- `icon` (string): Icon name.
- `stroke` (boolean): Outline style instead of filled.
- `disabled` (boolean): Reduced opacity.

When upgrading: `gray` → `grey`, `blue` → `sky` or `info`, `green` → `teal` or `success`, `orange` and `yellow` → `warning`, `red` → `crimson` or `destructive`, `purple` → `violet`, `white-destructive` and `surface-destructive` → `destructive`; `xs`, `sm`, `md` → `inline`, `lg` → `base`. Remove `shape`, `stroke`, and `disabled`.

## List (version 2)

Sets the look of the Markdown list inside it. Version 1 renders the list as usual and ignores both props.

```mdx
<List marker="box" start={3}>

1. Clone the repository.
2. Install dependencies.

</List>
```

Props:
- `marker` (string): `dot`, `number`, or `box` (numbers in grey boxes). Nested lists of the same kind take the same marker.
- `start` (number): First number. Applies to the top list only.

## Table (version 2)

Wrap a Markdown table in `<Table variant="grid">` to style it, or build a table from parts: `Table.Header`, `Table.Body`, `Table.Row`, `Table.HeaderCell`, `Table.RowHeader`, and `Table.Cell`. Version 1 renders the parts as a plain table and ignores `variant` and `layout`.

```mdx
<Table variant="grid" aria-label="Plan limits">
  <Table.Header>
    <Table.Row>
      <Table.HeaderCell>Plan</Table.HeaderCell>
      <Table.HeaderCell align="end">Seats</Table.HeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.RowHeader>Pro</Table.RowHeader>
      <Table.Cell align="end">10</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

Props:
- `<Table>`: `variant` (`minimal` or `grid`), `layout` (`equal` or `auto`), `aria-label`. A `<Table>` around an HTML table is dropped.
- Cells: `align` (`start`, `center`, `end`). `Table.Cell` also takes `variant` (`subtle` or `strong`).

## Quote (version 2)

Sets a quote's style. Version 1 renders the text as a plain quote and ignores every prop.

```mdx
<Quote author="Example customer" variant="card">
  Quoted text goes here.
</Quote>
```

Props:
- `variant` (string, default: "rule"): `rule`, `card`, or `plain`. `card` and `plain` add curly quotes.
- `author` (string): Attribution.
- `img` (string): Avatar next to the author.
- `icon` (string): Mark above the quote.

On version 2, a Markdown quote (`>`) whose last line starts with `—`, `–`, or `--` shows that line as the attribution. Version 1 renders it as part of the quote.

## Tree

Display hierarchical file/folder structures.

```mdx
<Tree>
  <Tree.Folder name="src" defaultOpen>
    <Tree.File name="index.ts" />
    <Tree.Folder name="components" defaultOpen>
      <Tree.File name="Button.tsx" />
      <Tree.File name="Input.tsx" />
    </Tree.Folder>
  </Tree.Folder>
  <Tree.File name="package.json" />
</Tree>
```

Tree.Folder props:
- `name` (string, required): Folder name.
- `defaultOpen` (boolean, default: false): Expanded by default.
- `openable` (boolean, default: true): Can expand/collapse.
- `highlight` (boolean, default: false): Highlight the folder and tint its descendants.

Tree.File props:
- `name` (string, required): File name.
- `highlight` (boolean, default: false): Highlight the file row.

## Mermaid diagrams

Use mermaid code blocks for plain flowcharts, sequence diagrams, and more. When a diagram needs custom layout, emphasis, hover detail or steps, build a widget instead (see `reference/widgets.md`).

````mdx
```mermaid
flowchart LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Action]
    B -->|No| D[Other action]
```
````

On version 2:
- `title="Deploy flow"` in the code fence, or `title` on `<Mermaid>`, shows a title in the diagram's header and names it for screen readers. Version 1 has no title.
- `actions={false}` hides the zoom and full-screen buttons.
- Colors come from the theme, so `%%{init}%%` themes and `themeVariables` are ignored. `placement` is ignored.

## MDX

Render content between `<MDX>` tags as MDX so headings, code fences, tables, and components compile like the rest of the page. Use it to put Markdown inside JSX expressions and conditionals.

````mdx
export const platform = "ios";

{platform === "ios" ? (
  <MDX>
    ## Install on iOS

    ```bash
    pod install
    ```
  </MDX>
) : (
  <MDX>
    ## Install on Android

    Add the SDK to your Gradle dependencies.
  </MDX>
)}
````

Only the active branch renders on the page.

Notes:
- Block form at the top level of a page: leave a blank line after the opening tag so content parses as block-level Markdown.
- Inside expressions, `<MDX>` strips the common leading indentation from its content.
- Headings inside `<MDX>` appear in the page's table of contents, including headings in branches that never render (such as the inactive side of a conditional).
- Code fences and inline code inside `<MDX>` compile like code at the page root. Raw `<`, `>`, `{`, and `}` need no escaping. Character references decode to their characters (`&lt;` renders as `<`; write `&amp;lt;` for a literal `&lt;`).
- Limits: nest `<MDX>` up to 8 levels deep; a page can expand up to 500 `<MDX>` fragments inside expressions. Exceeding either limit fails the build.

## Panel

Customize right sidebar content, replacing the table of contents.

```mdx
<Panel>
  <Info>Custom sidebar content goes here.</Info>
</Panel>
```

## Prompt

Display copyable AI prompts.

```mdx
<Prompt description="Generate a README" actions={["copy", "cursor"]}>
You are a technical writer. Generate a README for a Node.js project
that includes installation, usage, and contributing sections.
</Prompt>
```

Props:
- `description` (string, required): Card header. Supports Markdown; on version 2, only links, bold, italic, and inline code. On version 1, the card shows only `description`, not the prompt text.
- `actions` (array, default: ["copy"]): `"copy"`, `"cursor"`. On version 2, `cursor` adds an **Open in** menu with Claude, ChatGPT, and Cursor beside Copy. On version 1, it adds an **Open in Cursor** button.
- `icon` (string, version 1): Icon name.

## Color

Display color palettes. On version 1, readers click an item to copy its value; on version 2, the tile shows the value as text.

```mdx
<Color variant="compact">
  <Color.Item name="primary" value="#3B82F6" />
  <Color.Item name="success" value="#22C55E" />
</Color>
```

Use one color string per item. A per-theme value (`value={{ light: "#000", dark: "#FFF" }}`) is deprecated on version 1, and version 2 doesn't render that item; add a separate item for each theme instead.

Table variant with rows:

```mdx
<Color variant="table">
  <Color.Row title="Brand">
    <Color.Item name="primary" value="#3B82F6" />
    <Color.Item name="secondary" value="#8B5CF6" />
  </Color.Row>
</Color>
```

## Tiles (version 1)

Visual preview cards, typically used in grid layouts. On version 2, `<Tile>` renders only its content; use a `<Card>` with `img` and `href`, such as `<Card title="Accordion" img="/images/tiles/accordion.svg" href="/components/accordions" />`.

```mdx
<Columns cols={3}>
  <Tile href="/components/accordions" title="Accordion" description="Expandable content">
    <img src="/images/tiles/accordion.svg" alt="Accordion component preview" />
  </Tile>
</Columns>
```

Props:
- `href` (string, required): Link destination.
- `title` (string): Tile title.
- `description` (string): Short description.

## Update

Display changelog entries and release notes.

```mdx
<Update label="2024-10-11" description="v2.0.0" tags={["Feature", "Release"]}>
  ## What's new

  - Added dark mode support
  - Improved search performance
</Update>
```

Props:
- `label` (string, required): Date or version identifier.
- `description` (string): Version or release name.
- `tags` (string[]): Filterable tags. By default, selecting several tags shows updates with at least one of them, plus untagged updates. Set `filterTagMatch: "all"` in the page frontmatter to show only updates with every selected tag and hide untagged updates while a filter is active.
- `rss` (object): Custom RSS entry with `title`, `description`, and `date` (overrides the Git-derived publication date).

## Visibility

Show different content to humans (web UI), AI agents (Markdown output), or readers based on sign-in state and groups. Content marked `for="humans"` renders on the site but is excluded from `.md` URLs; content marked `for="agents"` is hidden on the site but included in Markdown output. The same rules apply to `llms-full.txt` and to `<Visibility>` inside snippets and custom components. Markdown output converts built-in components (callouts become alerts, cards, accordions and tabs become blockquotes that open with a `[card]`, `[accordion]` or `[tab]` marker and the title, steps become numbered titles), and never includes custom component source or imported data, so `Visibility` isn't needed to keep code out of Markdown. Interactive custom components (calculators, filterable galleries, charts) keep only their children plus a headline (`title`, `label`, `name`, or `path`, linked with `href`) and `description` or `alt` as body text, so wrap them in `for="humans"` and give agents a static form, such as a table or `Card`, in `for="agents"`.

```mdx
<Visibility for="humans">
  Click the **Get started** button in the top-right corner.
</Visibility>

<Visibility for="agents">
  To create an account, call `POST /v1/accounts` with a valid email.
</Visibility>

<Visibility for="signed-in">
  Go to your account settings to manage your API keys.
</Visibility>

<Visibility for="signed-out">
  Sign in to see the API keys for your account.
</Visibility>

<Visibility for={{ groups: ["admin", "enterprise"] }}>
  Admins and enterprise customers can configure SSO from the **Security** tab.
</Visibility>

<Visibility for={{ groups: { includes: ["staff"], excludes: ["contractor"] } }}>
  Find the internal runbook in the team wiki.
</Visibility>
```

Props:
- `for` (string | object, required): `"humans"`, `"agents"`, `"signed-in"`, `"signed-out"`, `{ groups: [...] }`, or `{ groups: { includes: [...], excludes: [...] } }` (set at least one list). Use a static value; content with a computed `for` value (variable or conditional) is excluded from Markdown output.

Sign-in and group rules require site authentication or personalization. `signed-in` renders only for readers with an active session; `signed-out` only for readers who are not signed in; `groups` only for signed-in readers in at least one listed group. With `includes`/`excludes`, excludes take priority; a rule with only `excludes` renders for everyone outside the excluded groups, including signed-out readers. `groups: ["*"]` matches every signed-in reader; `*` is not allowed in `excludes`. Markdown output and `llms-full.txt` remove `signed-in` and all `groups` content (even rules with only `excludes`) and include `signed-out` content. The assistant, MCP servers, and search and page content APIs apply the same sign-in and group rules per reader. With site authentication, `signed-in` and `groups` content is sent only to matching readers; with personalization only, it is hidden in the browser but still sent to every reader.

## View (version 1)

Language/framework-specific content sections that switch with a multi-view dropdown. On version 2, `<View>` renders only its content; use `<Tabs>` for alternatives in a section, or `<CodeGroup>` for code samples.

````mdx
<View title="JavaScript" icon="js">
  ```javascript
  console.log("Hello from JavaScript!");
  ```
</View>

<View title="Python" icon="python">
  ```python
  print("Hello from Python!")
  ```
</View>
````

Props:
- `title` (string, required): View selector label.
- `icon` (string): Icon name.

## GitHub (version 1)

On version 2, `<GitHub>` and `<GitHub.Repo>` render only their content; use `<Card title="mintlify/docs" icon="github" href="https://github.com/mintlify/docs" />` instead.

Embed a card that links to a public GitHub repository. The card fetches the repository's description, star count, and fork count from the public GitHub API when the page loads.

```mdx
<GitHub.Repo repo="mintlify/docs" />
<GitHub.Repo repo="mintlify/docs" variant="flat" />
```

`GitHub.Repo` props:
- `repo` (string, required): `owner/name` slug (for example, `mintlify/docs`) or a full GitHub URL.
- `variant` (string, default: `"inset"`): Card layout. Options: `inset`, `flat`.
- `className` (string): Additional CSS classes applied to the card.

## Table column widths

On version 1, Markdown tables size columns automatically based on content. On version 2, columns share the width equally with a 120px minimum, and an HTML table keeps the theme's table style only if its table tags have no attributes besides `colspan`, `rowspan`, `span`, `scope`, `headers`, and `abbr` with string values; any other attribute, such as `width`, `style`, or `className`, renders a native table. To control column widths on version 1, write the table in HTML and add a `<colgroup>` element that sets a width on every `<col>` (through the `width` attribute or an inline style). If any `<col>` is missing a width, Mintlify ignores the declared widths and sizes columns based on content. Tables too wide for the page scroll horizontally.

```html
<table>
  <colgroup>
    <col width="25%" />
    <col width="15%" />
    <col width="60%" />
  </colgroup>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>name</td>
      <td>string</td>
      <td>Full name of the user</td>
    </tr>
  </tbody>
</table>
```
