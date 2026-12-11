# Maintaining artifact-annotate

This repository is a Claude Code marketplace with one plugin. Only `plugins/artifact-annotate/` is installed. Everything else (this file, the top-level README, `docs/`) is for the repository page.

## Layout

- `.claude-plugin/marketplace.json`: lists the plugin, with `source` set to `./plugins/artifact-annotate`.
- `plugins/artifact-annotate/.claude-plugin/plugin.json`: the manifest and version.
- `plugins/artifact-annotate/skills/artifact-annotate/SKILL.md`: when Claude adds the layer and how it reads pasted notes.
- `plugins/artifact-annotate/skills/artifact-annotate/annotate-snippet.md`: the layer itself, in one `html` code block that Claude pastes verbatim into pages.
- `plugins/artifact-annotate/commands/annotate.md`: the `/annotate` command, plain instructions that last for the conversation.
- `evals/`: eval cases for `claude plugin eval` (review page gets the layer, a game does not, pasted notes are answered by number). Kept outside the plugin folder so they are not installed.
- `docs/make-icon.js`: draws `plugins/artifact-annotate/.claude-plugin/icon.png` (`node docs/make-icon.js`, needs Playwright).

## Rules

- **Snippet:** keep it self-contained. No network requests, no external scripts, fonts or images, and no capability declarations. Keep the settings block (`VERDICTS`, `HEADER`, `WITH_HEADINGS`, `ROOT`) at the top of its script.
- **Copied format:** keep it stable. `SKILL.md` and users rely on the header line `Annotations on the artifact above:`, numbering in page order, `> quote`, then the verdict and an optional ` — note`. If it changes, update the snippet, `SKILL.md` and both READMEs together.
- **Rule text:** the wording in `SKILL.md` (its description decides when the layer is added) and `commands/annotate.md` must agree.
- **Plugin folder:** keep large files out of `plugins/artifact-annotate/`, because everything in it is installed. The directory refuses files over 256 KiB.
- **Directory rules:** the organisation is not Verified, so the plugin folder may hold only Markdown, text, JSON, YAML and images. No hooks modules, scripts, HTML, `tsconfig.json`, `types/` or `CLAUDE.md` in it. Code goes inside fenced code blocks in Markdown, as the snippet does.
- **Directory text check:** every file in the plugin folder, its README and `plugin.json` included, must avoid what the directory's word check flags:
  - install steps, download or shell commands, package manager names, and settings or credentials file names;
  - web addresses, bare domains and email addresses (only the link fields in `plugin.json` may hold them). A file name with an extension that is also a domain ending, such as `md`, counts: name the snippet file in words in `SKILL.md`;
  - variables such as `$ARGUMENTS` or `${...}`: the snippet's JS uses string concatenation, not template literals with `${}`, and the command reads its argument without `$ARGUMENTS`;
  - HTML character codes such as `&amp;`: the snippet builds text with `textContent`, so it needs no escaping;
  - code that looks like a web address: a property whose name is a domain ending, such as `.top`, `.id`, `.map`, `.data`, `.style`, `.select` or `.target`. The snippet uses `r.y`, a note's `key`, `Array.from`, `nodeValue`, `setAttribute('style', …)`, `setSelectionRange` and a `tgt(e)` helper instead. Check new code against the IANA list of domain endings;
  - `execCommand`, `window.` globals, and words that look like command-line options, such as CSS custom properties written with two leading hyphens in prose.
  The top-level README and this file are not checked, so install steps and links belong there.

## Releasing a version

1. Raise the version in all three places together:
   - `plugins/artifact-annotate/.claude-plugin/plugin.json` (`version`)
   - the version badge in `README.md`
   - the first line and `version:` in `annotate-snippet.md`
2. Run, and fix anything they report:
   - `claude plugin validate .`
   - `claude plugin validate plugins/artifact-annotate --profile directory`
   - the evals, from a copy of the plugin, because `claude plugin eval` reads cases only from inside the plugin folder:
     ```
     T=$(mktemp -d) && cp -R plugins/artifact-annotate $T/ && cp -R evals $T/artifact-annotate/evals
     claude plugin eval $T/artifact-annotate --allow-tools Write Edit --trust-plugin --no-publish -j 3
     ```
     Every case should score 1.00 with the plugin. Run them after any change to the skill's `description`, which decides when the layer is added. `claude -p "/skill-doctor" --plugin-dir plugins/artifact-annotate` shows what the description costs in context; keep it near 150 tokens.
3. Scan for keys and tokens before every push.
4. Push to `main`. Users get the new version through `/plugin` update, and the plugin directory picks up changes on `main`.

Raise the version for any change to the plugin folder, including documentation inside it. Changes outside the plugin folder need no new version.
