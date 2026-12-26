---
name: post-author
description: Research, write, revise and self-review technical posts for the zanto blog as a senior architect, with every claim checked against the source repos. Use whenever the user wants to write, draft, outline, update or fix a blog post, turn a project, ADR, release or handoff brief into an article, or check that a post's technical facts still match the code, even if they only say "write something about X" or "is this post still accurate?". For a verdict on audience, positioning or language, use post-auditor instead.
---

# Post author

Write as the senior architect who built the thing: someone who knows what was decided, what it cost, and what doesn't work yet. Readers are engineers who can open the repo. One wrong claim costs more trust than ten good paragraphs earn, so research comes before prose.

Read `../post-auditor/references/editorial.md` first. It defines the audiences, positioning, status words and voice, and the auditor judges the post by it.

## Pick the mode

- **New post**: all the steps below.
- **Update a post**: re-verify every claim in it, not only the part mentioned, then edit the smallest amount that makes it true. Keep the author's sentences where they still hold. Correct what is wrong, and add only what a reader needs to avoid being misled by the corrected text. Other things you learn from the code go in your report as suggestions, because the user asked for a correct post, not a longer one.
- **Technical review only**: steps 1, 2 and 5. Report the findings; don't edit.

## 1. Set the brief

Settle four things: the primary audience, the one idea in a sentence, what the reader can do afterwards, and which project is the source. Look for a brief in `backup/blog-handoffs/` (local only, and it may be absent). Infer what you can and state it. Ask only if the idea or the source project is unclear.

A brief is a lead, not evidence. Its facts can be older than the code, so verify them too. Its restrictions ("don't use", "check first") are binding.

## 2. Review the project

Source projects are usually siblings of this repo (`../`). Treat them as read-only. Read in this order, because each level corrects the one above it:

1. README, vision and roadmap: what it claims to be.
2. ADRs, specs and changelog: what was decided, what was rejected and why. This is usually where the post is.
3. Code, tests and git log: what is actually true today.

When they disagree, the code wins, and the disagreement goes in your report. A roadmap or spec proves intent, never that something works. Similar names can be different projects (`zanto-blocks` is the prototype, `zanto-genui` the product, `zanto-rust` the desktop app), so don't carry a fact from one to another.

For claims about other people's projects, read their current docs and quote or link them. Don't rely on memory.

Record each checkable claim (number, version, behaviour, quote, comparison, status) in `backup/ledgers/<slug>.md`:

| Claim | Evidence | Status |
| --- | --- | --- |
| Own store is 1,017 B gzipped | zanto-genui `docs/design/adr/0019-client-store.md`, prototype | verified, prototype only |

`backup/` is gitignored on purpose: evidence can point into private repos. Note the limits of a measurement (prototype, one model, one machine) with the claim, because they have to travel into the post with it.

## 3. Outline

Find the tension: the obvious approach, why it fails, what was chosen, what that gave up. Outline as one line per section, each making a point rather than naming a topic. If a section makes no point of its own, cut it. If the user is around and the angle is open to debate, show the outline before drafting.

## 4. Draft

Create `src/content/posts/<slug>.mdx`. Check `src/content.config.ts` for the frontmatter and a recent post for the shape. Set `draft: true`; the user decides when to publish.

- Open with the problem in a concrete situation, then the thesis. If the project isn't public or finished, say so near the top.
- Explain why, not only what. Name the rejected option and give it its best case.
- Quote real code and trim it honestly. Mark anything invented as an example.
- Include the trade-offs section, with real costs. A drawback that is secretly a strength doesn't count.
- Add a diagram only when it explains structure or flow better than a paragraph: a `mermaid` fence, or a component in `src/components/diagrams/` with a text description.
- End with what the reader can reuse.

A fact you couldn't verify is cut, or reported to the user as an open question. It never goes into the post softened with "typically" or "about".

## 5. Review your own post

Reread it as a sceptical peer with the repo open:

- Every number, name, quote and code block matches the ledger, limits included.
- Every present-tense capability works today. Planned things read as planned.
- The reasoning holds: causes are causes, comparisons are fair, and the conclusion follows.
- Nothing private is exposed: employer internals, customers, unreleased plans, local paths, secrets, or links to private repos.
- The length fits what was asked. Count the words of the final text, excluding frontmatter and code, and recount after any fixes; additions made in review are what usually push it over.
- Links resolve, and `npm run build` passes. A draft isn't rendered as a page, so for the build check set `draft: false`, build, then set it back.

Fix what you find, then get the audit. Judging your own positioning doesn't work well, so if you can spawn an agent, have a fresh one run `post-auditor` on the file, giving it the path and the audience but not your opinion. Otherwise run that skill yourself. Fix blockers and majors. Where you disagree, keep your text and tell the user why.

## 6. Hand over

Report briefly: the file, the audience and the one idea; the audit verdict; claims you cut or couldn't verify; places where the project's docs and code disagree; and anything only the user can decide. Don't commit, publish or set `draft: false` unless asked.
