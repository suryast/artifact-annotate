<p align="center">
  <img src="plugins/artifact-annotate/.claude-plugin/icon.png" alt="artifact-annotate logo: a page with one highlighted line and an answer bubble" width="112" height="112">
</p>

<h1 align="center">artifact-annotate</h1>

<p align="center">
  <strong>Inline review comments for Claude artifacts.</strong><br>
  A Claude Code plugin: highlight any sentence in a page Claude wrote, answer it in place, and paste every answer back into the chat.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Claude%20Code-plugin-d97757" alt="Claude Code plugin">
  <img src="https://img.shields.io/badge/version-0.2.4-informational" alt="Version 0.2.4">
  <a href="https://claude.ai/customize/plugins/id/886cf689-44de-47a8-b387-17eace9b9e04%40anthropic-plugin-directory"><img src="https://img.shields.io/badge/Claude-plugin%20directory-d97757" alt="In the Claude plugin directory"></a>
</p>

![Selecting three sentences on a sample review page, answering each one, opening Notes and pressing Copy all](https://github.com/user-attachments/assets/119e8222-f338-4e1c-b03e-7ae877c60a8f)

*A sample review page: select a sentence, answer it, open Notes, press Copy all, then paste into the chat. The pointer and captions were added for the recording.*

## Why

Claude often hands you a plan, proposal, spec or code review as an HTML artifact. Giving feedback on it usually means retyping quotes into the chat. With this plugin, review pages that Claude writes get an annotation layer:

- **Select any text** and answer it with **Yes**, **No**, **Explain this to me** or a free-text note.
- **See every answer** as a highlight on the page and as a row in a Notes panel, where you can edit or delete it.
- **Copy all** puts every answer on the clipboard as one block, numbered in page order. Paste it into the chat and Claude answers item by item, and updates the page if you asked for changes.

It adds the layer on its own when a page asks for your review, so there is no keyword to remember. It makes no network requests.

The idea comes from [rex-annotate](https://github.com/alecharmon/rex-annotate), which does the same for terminal output in Rex.

## Where it works

| Where | How it works | Tested |
|---|---|---|
| claude.ai in a browser | The page opens as an artifact beside the chat. Paste your notes into the same chat. | Yes |
| Claude desktop app | The page opens as an artifact beside the chat, as on claude.ai. Paste your notes into the same chat. | Yes |
| Claude Code in a terminal | Claude saves the page as an HTML file. Open it in your browser, then paste your notes at the prompt. | Yes |

It works best where Claude can publish an artifact, because the page sits next to the chat.

## Install

**From the Claude plugin directory:** open [artifact-annotate in the directory](https://claude.ai/customize/plugins/id/886cf689-44de-47a8-b387-17eace9b9e04%40anthropic-plugin-directory) and add it. No command needed.

**From GitHub**, at the prompt of a Claude Code terminal session:

```
/plugin install artifact-annotate --marketplace suryast/artifact-annotate
```

Answer `y` to add the marketplace, then pick a scope. From a shell: `claude plugin install artifact-annotate --marketplace suryast/artifact-annotate`. In the desktop app: click **+** next to the prompt box, then **Plugins**, then **Add marketplace** with `suryast/artifact-annotate`, then **Add plugin**.

To try it from a clone without installing: `git clone https://github.com/suryast/artifact-annotate` then `claude --plugin-dir ./artifact-annotate/plugins/artifact-annotate`.

## Use

Ask Claude for anything that needs your review, such as "write up the rollout plan for me to approve". The page Claude publishes has a **Notes** button at the bottom right.

1. Select a sentence. A small box opens beside it.
2. Optionally type a note, then press **Yes**, **No** or **Explain this to me**. Press Enter in the note field to save the note alone.
3. Click a highlight, or **Edit** in the Notes panel, to change a note. **Delete** removes it.
4. Open **Notes**, press **Copy all**, and paste into the chat.

Keyboard: select text with Shift and the arrow keys, then press **Alt+A**. **Escape** closes the box or the panel.

What gets pasted:

```
Annotations on the artifact above:

1. > If error rates rise above 0.5% for ten minutes, the router sends reads back to v1 without a deploy.
   No — make it 1%

2. > We also add a small boost for documents edited in the last 30 days, which nobody has tested yet.
   Explain this to me
```

Notes are numbered in page order, not in the order you made them.

### `/annotate`

| Command | Effect for this conversation |
|---|---|
| `/annotate` | Toggle the layer off and on |
| `/annotate on` / `review` | Add it to review pages (the default) |
| `/annotate off` | Add it only when you ask. Claude still reads pasted notes. |
| `/annotate always` | Add it to every HTML page |
| `/annotate status` | Show the current choice |
| `/annotate buttons Ship, Hold, Why?` | Use your own answer buttons (`buttons reset` for the default) |

Each choice lasts for the conversation. A new conversation starts with the default: the layer on review pages, with the buttons Yes, No and Explain this to me.

## Limits

- **Only pages Claude writes with this plugin installed.** The layer is code inside the page. A plugin cannot draw inside an artifact's frame, so the layer cannot be added to other artifacts, to older pages, or to decks, documents and designs made from an artifact type.
- **Notes come back by paste.** The page cannot send them to the chat, and the plugin does not read the page.
- **Notes are not saved.** A reload or a new version of the page clears them. Copy them first.
- If the viewer refuses the clipboard, Copy all shows the text, already selected, to copy by hand.

## FAQ

**Does it work with artifacts on claude.ai and in the Claude desktop app?**
Yes, both. It works in the artifact viewer on claude.ai in a browser and in the Claude desktop app, for HTML page artifacts that Claude writes while the plugin is installed.

**Does it work in a terminal session?**
Yes. Claude saves the review page as an HTML file and tells you where it is. Open it in your browser, make your notes, press Copy all, and paste the block at the terminal prompt.

**Can it annotate an artifact someone else made, or an existing one?**
No. The layer is code inside the page, so only pages written with the plugin have it.

**Can Claude read my notes without a paste?**
Not in this version. A page cannot send text to the chat, so notes come back by paste.

**Does it send my notes anywhere?**
No. The layer makes no network request, and the notes stay on the page until you copy them.

**Can I change the buttons?**
Yes. Run `/annotate buttons Ship, Hold, Why?`, or name the buttons when you ask for the page.

## Privacy

artifact-annotate collects no data.

- The plugin is a skill and a `/annotate` command, both plain Markdown. It runs no code of its own, makes no network request and stores nothing.
- The layer in each page makes no network request and declares no capability. Your notes stay in that page, in your browser, and a reload clears them.
- The layer writes to your clipboard only when you press **Copy all**. What you paste into a chat is then handled like the rest of that chat.
- The author receives nothing: no analytics, no telemetry, no accounts.

Questions about privacy: [open an issue](https://github.com/suryast/artifact-annotate/issues).

## Files

Only `plugins/artifact-annotate/` is installed, about 150 KB. The rest of the repository is for this page.

```
.claude-plugin/marketplace.json            lists the plugin, so /plugin install works
CLAUDE.md                                  notes for maintaining this repository
plugins/artifact-annotate/                 the plugin
  README.md                                short version of this page
  .claude-plugin/plugin.json               manifest
  .claude-plugin/icon.png                  logo and plugin icon
  skills/artifact-annotate/SKILL.md        when to add the layer, how to read pasted notes
  skills/artifact-annotate/annotate-snippet.md     the layer (CSS and JS, about 240 lines, in a code block)
  commands/annotate.md                     the /annotate command
evals/                                     eval cases for claude plugin eval (see CLAUDE.md)
docs/make-icon.js                          draws the icon (node docs/make-icon.js)
```

## License

MIT. See [LICENSE](LICENSE).
