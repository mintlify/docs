# Built-in components

See `reference/components.md` for props. The standalone `@mintlify/components` package is a separate distribution; the same name does not guarantee identical props or parts.

## Theme version 2

Components render with different markup on version 2. Restyle every instance through its `[data-component-item]` hook (see [selectors](selectors.md#components)), and use `className` only for a single instance.

| Component | Customize with |
| --------- | -------------- |
| Callouts | `[data-component-item="alert"]` with its `data-variant`. The `color` prop is ignored, so CSS is the only way to recolor a callout. |
| Card / Columns | Props: `variant`, `joined`, `horizontal`, `img`, `icon`, `cta`. No documented hook; inspect before writing CSS. |
| Badge | `color`, `type`, `size`, `icon` props first; `[data-component-item="badge"]` and `badge-label`. |
| Icon | `color` prop. An icon without `color` takes the color of the surrounding text, not the primary color. `[data-component-item="icon"]`; version 2 icons have no `icon` class. |
| Mermaid | Colors come from the theme; `%%{init}%%` themes and `themeVariables` are ignored. `[data-component-item="mermaid"]`. |
| Video | `className` and `style` on `<video>` aren't applied; `width` and `height` or an `aspect-*` class set the shape. `[data-component-item="video"]`. |
| Images | `[data-component-item="image"]` and `image-media`. Images inside text stay plain `<img>` elements. |

## Theme version 1

| Component                                    | Customize with                                                                                                                                                                |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Card / Columns                               | `title`, `icon`, `color`, `img`, `href`, `cta`, `horizontal`, `arrow`, `disabled`; `className` on the root. Icon, image, and CTA parts exist only when those props are set.   |
| Callouts (Note, Warning, Info, Check, Danger) | Restyle a type site-wide with `.callout[data-callout-type="note"]` (parts: `callout-icon`, `callout-content`). Use `className` only for a single instance. Preserve contrast. |
| Tabs / Tab                                   | Inactive panels stay mounted but hidden; measure or initialize content only when its panel is visible.                                                                                                      |
| Tree                                         | `highlight` and `defaultOpen` instead of inner-node CSS. Folder highlight tints descendants.                                                                                  |
| Accordion / Expandable / Steps               | Props and content. The component owns disclosure state and keyboard behavior.                                                                                                 |
| Code blocks / CodeGroup                      | Fence metadata and props first. Controls reserve space through `--code-padding-right`.                                                                                        |
| Frame / images                               | `className` and image sizing. Preserve alt text.                                                                                                                              |
| Mermaid / Tooltip / search / assistant       | Overlays can be portaled. Target only configured features and keep focus behavior intact.                                                                                     |
| Banner / MDX / Visibility                    | No `className` support. Use props or an authored wrapper.                                                                                                                     |

## Icons

Prefer the `color` prop. If you must use CSS, inspect which branch rendered. The example below uses version 1 card hooks:

| Rendered as          | Recolor with                                             |
| -------------------- | -------------------------------------------------------- |
| SVG used as CSS mask | `background-color`; `fill` and `stroke` have no effect   |
| Inline SVG           | `fill`, `stroke`, or `currentColor`                      |
| `<img>`              | Cannot be recolored; size with width, height, object-fit |
| Emoji                | Multicolor glyphs do not recolor                         |

```css
.example-card [data-component-part="card-icon"] svg {
  background-color: #2563eb;
}

html.dark .example-card [data-component-part="card-icon"] svg {
  background-color: #93c5fd;
}
```

Keep SVGs fully opaque; use a lighter solid color for a softer look.
