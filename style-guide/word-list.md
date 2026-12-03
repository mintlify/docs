# Word list

This list covers how to write Mintlify terms. For what they mean, see the public [glossary](../reference/glossary.mdx). For general terms, follow [Google's word list](https://developers.google.com/style/word-list). Vale enforces Google's swaps in `.vale/styles/Mintlify/WordList.yml` and the unambiguous product terms from this list in `.vale/styles/Mintlify/ProductTerms.yml`.

When you add a term here:

- If the "Don't use" form is unambiguous, add a swap to `ProductTerms.yml`.
- If Vale flags the term as a misspelling, add it to `.vale/styles/config/vocabularies/Mintlify/accept.txt`. Prefix the entry with `(?i)` unless you want Vale to enforce its capitalization. An entry with capitals, like `Agent`, flags every lowercase "agent."

## Mintlify product terms

In general, Mintlify product names are lowercase if they are terms commonly used in other contexts like editor, assistant, or agent. Only proper nouns are capitalized.

| Use | Don't use | Notes |
| --- | --- | --- |
| Mintlify | mintlify | Company and product. |
| dashboard | Dashboard |  |
| editor | Web Editor | the editor can be accessed in a web browser or the desktop app, so make sure it is clear what you're referring to |
| CLI | cli, command-line tool | |
| `mint` | mint (unformatted) | The CLI command, in code format. |
| `docs.json` | docs.json (unformatted), mint.json | Always in code format. mint.json is the legacy name; mention it only in migration content. |
| MDX | mdx, Mdx | |
| frontmatter | front matter, front-matter | |
| API playground | API Playground | Can refer to it as the playground when the context is clear |
| assistant | Assistant, chatbot | Use "AI assistant" when readers need context about what the assistant is or when you describe the general category. |
| agent | Agent | Use "Mintlify agent" to distinguish it from other agents, such as coding agents. Use "AI agent" for the general category. |
| automations | workflows | Automations were previously called workflows |
| project | deployment | Projects were previously called deployments |
| site, knowledge base | docs project, Docs, base, Base | The two project types. Lowercase in running text. "Base" was the previous name for knowledge bases; mention it only in the changelog. Code values keep the old names, such as `projectType: "workspace"`. |
| preview deployment | preview, preview link | |
| Mintlify MCP | admin MCP, Admin MCP | The authenticated MCP server at `mcp.mintlify.com` that edits content and settings. "Admin MCP" was the previous name; mention it only in the changelog and glossary. |
| docs MCP | search MCP, hosted MCP | The MCP server Mintlify hosts for each published site. Capitalize it only at the start of a sentence or heading. "Search MCP" and "hosted MCP" were previous names; mention them only in the changelog and glossary. |
| Free, Pro, Enterprise | Growth, Hobby | Current plan names. |
| theme version 2, theme version 1 | v2, Mintlify v2, Rebuilt, new theme, legacy theme | Use only when the reader needs to tell the versions apart. Otherwise describe the product without a version. "Mintlify v2" and "Rebuilt" are marketing names. |
| sign in, sign in to | log in, login (as a verb), sign into | |

## Technical terms

| Use | Don't use | Notes |
| --- | --- | --- |
| boolean | bool | In prose and property descriptions. |
| OpenAPI | Open API, openapi | |
| llms.txt | LLMs.txt, llms-txt | |
| MCP server | MCP Server | |
| AI | A.I. | |

## Miscellaneous

- "users" means the reader's audience interacting with their site, not the reader. Use "you" for the reader.
