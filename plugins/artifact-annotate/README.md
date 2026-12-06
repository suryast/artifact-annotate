# artifact-annotate

Inline review comments for Claude artifacts. When Claude writes a page that asks for your review, such as a plan, proposal, spec or code review, the page gets an annotation layer. This works for artifacts on claude.ai and for HTML files Claude saves in a terminal session, which you open in your browser:

1. Select any sentence and answer it with **Yes**, **No**, **Explain this to me** or a note.
2. Open **Notes** to see every answer in page order, and edit or delete them.
3. Press **Copy all** and paste the block into the chat. Claude answers each item by its number.

Install, at the prompt of a Claude Code session:

```
/plugin install artifact-annotate --marketplace suryast/artifact-annotate
```

The layer is added without a keyword. `/annotate` turns it off or on for the conversation (`on`, `off`, `always`, `review`, `status`), and `/annotate buttons Ship, Hold, Why?` sets your own answer buttons.

The plugin is plain Markdown: a skill and one command. The layer makes no network requests. It works only on pages Claude writes while the plugin is installed, notes come back by paste, and a reload clears them.

Full documentation and a demo: https://github.com/suryast/artifact-annotate

License: MIT.
