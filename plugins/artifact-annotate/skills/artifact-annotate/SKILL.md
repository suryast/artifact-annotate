---
name: artifact-annotate
description: Lets the reader answer any sentence of an HTML page (artifact or saved file) with Yes, No, Explain this to me or a note, then paste all answers back as one block. Use it unprompted for pages that ask for review, approval or comments (plans, proposals, specs, code reviews, drafts, findings), when asked for an annotatable page, and for a message holding a block that starts "Annotations on the artifact above:".
---

# Annotation layer for HTML pages

The layer is one self-contained block of CSS and JavaScript, kept in the `html` code block of the snippet file in this skill's folder (the base directory named when this skill loads). The snippet file is named annotate-snippet, with the extension `md`. It makes no network request and needs no capability. The reader selects text, a small box offers the answer buttons and a note field, each answer shows as a highlight and as a row in a Notes panel, and **Copy all** puts every answer on the clipboard as plain text for the chat.

## When to add it

- Add it to a page that asks the reader to judge its content line by line: plans, proposals, specs, design or code reviews, drafts to approve, findings, migration or rollout plans, change summaries, decision memos.
- Also add it whenever the user asks for an annotatable, reviewable or "answer in place" page.
- Leave it out of games, apps, tools, dashboards, slide decks, design canvases and other visual pieces, unless the user asks.
- If the user ran `/annotate` in this conversation, its latest choice wins: `always` adds the layer to every HTML page you write, `off` adds it only when asked, and `on` or `review` is the default above. A `/annotate buttons` choice sets `VERDICTS`.
- It works on pages you publish as artifacts and on HTML files you save, for example in a terminal session that cannot publish. It works only on pages you write: it cannot annotate an artifact you did not write, or one made from an artifact type (a deck, a document, a design).

## How to add it

1. Read the snippet file in full.
2. Paste everything inside its `html` code block, without the fence lines, verbatim just before `</body>`, after the page's own scripts. Do not rewrite, shorten or restyle it.
3. You may change only the settings at the top of its script:
   - `VERDICTS`: the answer buttons. Keep the default `['Yes', 'No', 'Explain this to me']` unless the user gives another list, in their message or with `/annotate buttons`.
   - `ROOT`: set it to `'main'` (or the page's content wrapper) when the page has navigation or chrome that should not be annotated.
   - `WITH_HEADINGS`: `true` adds `In "<section heading>":` above each quote. Use it for long pages with many sections.
4. Write the page so each claim can be answered alone: short paragraphs, one decision or claim per sentence, headings that state their point.
5. Put one plain line near the top, such as: "Select any sentence to answer it. Open Notes, press Copy all, then paste into the chat."
   For a saved file, tell the user its path and to open it in a browser, since a terminal cannot show it.
6. The layer uses the page's own CSS colour variables when they exist: the custom properties named bg, ink and accent (each written with two leading hyphens in CSS). It also follows `data-theme` and `prefers-color-scheme`. Keep those names if you define page colours.
7. When you republish the page, keep the snippet. Notes the reader made are lost on reload, so tell the reader to copy their notes before you change the page.

## Reading pasted notes

A pasted block looks like this:

```
Annotations on the artifact above:

1. > If error rates rise above 0.5% for ten minutes, the router sends reads back to v1.
   No — make it 1%

2. > We also add a small boost for recently edited documents.
   Explain this to me
```

- Items are numbered in page order, not the order the reader made them. Each has a `>` line, the exact text they selected (line breaks became spaces), then their answer. An answer is a verdict, a verdict plus ` — ` and a note, or a note alone. Some blocks add `In "<heading>":` above the quote.
- Read verdicts in any letter case: pages made before version 0.1.4 copy them in lowercase.
- Find each quote in the latest version of the page. If a quote no longer matches (you changed the page since), say which item and work from the closest text.
- `Yes`: the reader approves that text. Keep it and act on it where it asks for an action.
- `No`: the reader rejects it. Do not do it. Use the note to work out what they want instead, and ask only if the note leaves it unclear.
- `Explain this to me`: explain that text in plain words in your reply, in a short paragraph per item, with the reason or evidence behind it. Do not change the page for it unless the explanation shows the text was wrong.
- A note alone, or another verdict: read it as the reader's instruction or question about that text.
- Answer every item, in the block's order, by its number. Group the explanations, then the changes you make, then any questions. Never drop an item silently.
- If the notes ask for changes to the page, make them and republish it with the snippet kept, and say which items the new version addresses.

## Limits to tell the user when it comes up

- The layer lives in the page, so only pages written with it have it.
- Notes come back by paste. The page cannot send them to the chat, and they are not saved between visits.
- If the viewer blocks the clipboard, Copy all shows the text in a box, already selected, to copy by hand.
