# Content strategy

## Just enough docs

- Document what readers need to succeed, and nothing more. Too much content hides what people are looking for.
- For AI agents, exhaustive reference can be helpful for information that isn't in their training data. For example, provide all flags and settings options for commands and operations an agent can perform. But for content only relevant to agents, consider making it a hidden page.

### Leave out what readers won't act on

A fact can be true and still not belong on the page. Before you add a fact, consider what a reader would do differently after reading it. If the answer is nothing, cut it.

Facts that usually fail this test:

- How a feature works internally, when the reader only needs the result.
- Details of the UI the reader can see for themselves.
- Warnings about mistakes the steps don't lead the reader to make.
- Facts another page already covers. Link to that page instead.

If a fact matters only to some readers, such as readers with an unusual setup, put it where those readers run into it, such as a troubleshooting section or a note callout.

## Before you write

- Search for existing content first. Add content to relevant pages rather than creating new ones, unless the new page serves a distinct task.
- Duplicate content only for a deliberate reason. When the same fact is needed in more than one place, put it in a snippet for reuse.
- Make the smallest change that solves the problem.

## Where content goes

- Put new pages in the nav group that matches the user journey.
- Filenames use kebab-case, such as `custom-domain.mdx`.
- Order content by how often readers need it; most common tasks come first.
- The help center is for agent-written content that answers specific user questions from conversations with support or the assistant.
- Guides are end-to-end tutorials and best practices for concepts adjacent to Mintlify but not part of the platform itself. Like Git best practices or integrating Mintlify CLI commands into your CI pipeline.

## Localization

- Only edit English content, including in `docs.json`. Don't change the navigation for other languages. Translations in `es/`, `fr/`, and `zh/` are generated after merge by an automation.
- If you remove image files that are present in localized pages, the broken link check CI fails, but the translation automation will fix it.

## Page structure

- Lead with context: what something is and why you'd use it, then how.
- Prerequisites go at the start of procedural pages.
  - Make each prerequisite something the reader can check before they start. Write "The admin role in your organization," not "The permissions these steps require."
  - Require the least access that works. Don't require an admin role if an editor can complete the task.
- When you say the reader can do something, link to the steps or include them. Write "You can [add a custom domain](/customize/custom-domain)," not "You can also use a custom domain."
- Link to sections instead of pointing at them. Write "See [Overages](#overages)," not "See the section above."
- Offer one opinionated path. Only show alternatives when readers genuinely choose between them.
- Include a verification step or expected result for major procedures.

## API reference pages

- Document every parameter, including optional ones.
- Show authentication with a correctly formatted example.
- Include success and error response examples with realistic data.
- List the HTTP status codes the endpoint returns and what each means.
- Include pagination details when they apply.
- Include rate limits if you can confirm them. Don't guess or leave a placeholder.

### Endpoint summaries

The `summary` field is the endpoint's page title and sidebar label unless the page's frontmatter sets a `title`. When both exist, keep them the same.

- Start with a verb in sentence case: "Get agent job," "Create agent job," "Trigger automation."
- Use "Get" to read one resource, "List" to read a collection, and "Create," "Update," or "Delete" for those operations. For other actions, use the specific verb, such as "Trigger," "Send," or "Search."
- Name the resource without articles: "Get assistant conversation thread," not "Get an assistant conversation thread."
- When more than one version of an endpoint is in the navigation, add the version in parentheses to the older ones only: "Create agent job (v1)."

### Endpoint descriptions

- Start the first sentence with a present-tense, third-person verb that matches the summary: "Creates," "Retrieves," "Lists," "Updates," "Deletes," "Triggers." Don't start with "This endpoint" or an imperative like "Get" or "Queue."
- Describe what the endpoint does and what it returns in one or two sentences, then add details the reader needs to call it, such as polling behavior or required setup.
- End with the authentication requirement: "Authenticate with an admin API key."

### Status codes

- Only document status codes that you've confirmed in the server code.
- Each response needs a description that says when the endpoint returns it. A bare status code or "A successful response" isn't enough.
- Every authenticated endpoint documents `401`. Every endpoint that accepts parameters or a request body documents `400`.
- Use the standard descriptions in the following table by default. When the endpoint has specific causes, such as a resource that exists but isn't active, list those causes instead.

| Code | Standard description |
| --- | --- |
| `200` | The request succeeded. |
| `201` | The resource was created. |
| `202` | The request was accepted and queued for processing. |
| `400` | The request is invalid. The response body describes the error. |
| `401` | The API key is missing or invalid. |
| `402` | Your plan or credits don't cover this request. |
| `403` | Your API key or plan doesn't have access to this resource. |
| `404` | The resource doesn't exist or doesn't belong to this project. |
| `409` | The request conflicts with the current state of the resource. |
| `429` | You exceeded the rate limit. Wait, then retry the request. |
| `500` | An unexpected server error occurred. Retry the request. If the error continues, contact support. |
| `503` | The service is temporarily unavailable. Retry the request. |

## Two workflows: editor (web or desktop app) and CLI

- When a task can be done in the editor or locally via the CLI, cover both. Use tabs, or separate sections if the steps diverge a lot.
- Don't assume Git knowledge in web editor paths.

## Plan gating

- If a feature requires a paid plan, add a one-sentence `<Info>` callout at the top of the page: "<Feature> requires a [Pro or Enterprise plan](https://mintlify.com/pricing?ref=x)."
- Verify gating against the pricing page and the code before you add or remove a callout. The pricing table is the public source of truth.

## Changes, moves, and deprecations

- When you move or rename a page, add a redirect in `redirects.json`, which `docs.json` pulls in through `$ref`.
- Remove deprecated features rather than keeping "deprecated" callouts, except during an announced migration window.
- Update screenshots when the UI changes.

## Theme versions

The Mint, Maple, Luma, and Linden themes have two versions, set with `themeVersion` in `docs.json`. New sites use version 2. Existing sites stay on version 1 until they upgrade.

- Describe theme version 2 as the product. Write pages for how version 2 works.
- When version 1 works differently in a way that changes what the reader writes or sees, add a `<Note>` where the reader runs into it. Start it with "On theme version 1," and link the first mention on a page to [Theme versions](../customize/themes.mdx#theme-versions).
- Skip version 1 notes for visual differences and for markup or CSS details. CSS selectors for each version belong on [Custom scripts](../customize/custom-scripts.mdx).
- Keep pages for components that only work on version 1, with a note at the top that names the replacement. Don't hide them, since readers on version 1 and their agents need to find them.

## Changelog

- Our changelog updates weekly with new releases, improvements, and bug fixes.
