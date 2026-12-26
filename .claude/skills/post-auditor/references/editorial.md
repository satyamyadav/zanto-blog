# Editorial guide

Shared by `post-author` and `post-auditor`. Change the blog's standards here, not in the skills.

## Positioning

The blog is "Notes on local-first AI": local-first agents, generative UI and platform engineering, from the people building zanto. Its edge is first-hand engineering judgement, with decisions, costs and limits included. It isn't a news site, a tutorial farm or a product brochure.

A post earns its place when the reader could use the idea without using our software. The project is the evidence, not the pitch.

## Projects

Check each project's current status in its repo before relying on this table.

| Name in posts | Repo | What it is |
| --- | --- | --- |
| zanto | `zanto-rust` | Private, local-first AI desktop app and CLI |
| Zanto GenUI | `zanto-genui` | Self-hosted registry of UI blocks for agents. Separate from the app |
| the GenUI prototype | `zanto-blocks` | Earlier prototype with the travel reference app |

The names are close enough to confuse a new reader, so a GenUI post says once that it is separate from the app.

## Audiences

Pick one primary audience per post. Others may read along, but the primary one settles every question of depth.

| Audience | Already knows | Explain | Wants |
| --- | --- | --- | --- |
| **AI application engineers** | LLM APIs, tool calling, JSON, web development | Our terms, local-model limits, registry internals | A pattern to copy, real code, failure modes |
| **Architects, staff engineers and engineering leaders** | System design, versioning, trade-offs | Agent-specific mechanics, briefly | The decision, the rejected options, the cost over time |
| **Frontend and design-system engineers** | Components, bundlers, accessibility, semver | Agents, constrained decoding, MCP | What changes for their components and who owns what |
| **Privacy-minded users** | Using desktop apps, perhaps an API key | Providers, local models, permissions; no internals | What it does, what leaves the machine, how to try it |

For the first three, don't explain JSON, APIs or Git. For the last, code blocks and architecture terms need a strong reason to be there.

## Status words

Use the words exactly, because readers plan around them.

| Say | Only when |
| --- | --- |
| released, available | Someone outside can get it today; link to it |
| built, not public yet | It works, but only locally or privately |
| prototype | It showed the idea works and isn't the product |
| planned | Decided or on the roadmap, not built |
| open question | Not decided |

A measurement always carries its conditions: what ran, on what, how many times. "Not a benchmark" is worth saying when it's true.

## Voice

- First person singular ("I") for the author's decisions and experience, even if the request says "we", unless the user asks for "we" in the post or several people are the authors. Plain English, short paragraphs, one idea per section.
- Concrete before abstract: show the case, then name the principle.
- State limits directly, close to the claim they limit.
- No hype (revolutionary, seamless, blazing fast, game-changing), no "simply" or "just" for things that are hard, no "in today's fast-moving world" openings.
- Be fair to alternatives: describe them in their own words, link to them, and say when they're the better choice.
- Use the same term for the same thing throughout. Expand an acronym the first time if the primary audience might not know it.

Good: "Block parts are sent only once validated, which in the travel demo means about 25 s with no block visible."
Bad: "Zanto GenUI delivers blazing-fast, production-grade UI."

## Length and packaging

- As long as the idea needs; 900 to 2,000 words is usual here. Cutting beats compressing.
- Title: the specific claim, not the topic. Description: the point in one or two sentences, readable without the title.
- Reuse existing tags before adding new ones.

## Never publish

Employer-internal names, code, metrics or screenshots; customer names; secrets; local file paths; links to private repos; unreleased plans the owner hasn't cleared. Work done for an employer stays at pattern level unless it's already public.
