---
description: Choose when Claude adds the annotation layer, for this conversation (on, off, always, review, status, buttons)
argument-hint: "[on|off|always|review|status|buttons <labels>]"
---

The user ran `/annotate`. Any option they typed after it comes with this text as its argument; no argument means they typed none. It sets how you use the artifact-annotate skill for the rest of this conversation, and it replaces any earlier `/annotate` choice. Read the argument in any letter case:

- No argument: a toggle. If an earlier `/annotate` in this conversation turned the layer off, turn it back on for review pages. Otherwise turn it off.
- `on` or `review`: add the layer to every HTML page that asks the reader to review, approve, decide on or comment on its content, whether you publish it as an artifact or save it as a file. This is the default when the user has not run `/annotate`.
- `always`: add the layer to every HTML page you write, artifact or saved file.
- `off`: add the layer only when the user asks for it. Still follow the skill's "Reading pasted notes" part when the user pastes a block that starts "Annotations on the artifact above:".
- `status`: change nothing, and say which of these applies now.
- `buttons` followed by comma-separated labels, such as `buttons Ship, Hold, Why?`: from now on set `VERDICTS` in the snippet to those labels, in that order. `buttons reset` goes back to `Yes, No, Explain this to me`.
- Anything else: change nothing, say the option is unknown, and list the options above.

Reply with one short line and nothing else, such as "Annotation layer: on for review pages, for this conversation." or "Annotation layer: off (added only when you ask), for this conversation." Do not write or change a page now.
