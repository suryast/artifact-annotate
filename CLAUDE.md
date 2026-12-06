# Maintaining artifact-annotate

This repository is a Claude Code marketplace with one plugin. Only `plugins/artifact-annotate/` is installed. Everything else (this file, the top-level README, `docs/`) is for the repository page.

## Layout

- `.claude-plugin/marketplace.json`: lists the plugin, with `source` set to `./plugins/artifact-annotate`.
- `plugins/artifact-annotate/.claude-plugin/plugin.json`: the manifest, version and `userConfig` settings.
- `plugins/artifact-annotate/skills/artifact-annotate/SKILL.md`: when Claude adds the layer and how it reads pasted notes.
- `plugins/artifact-annotate/skills/artifact-annotate/annotate-snippet.html`: the layer itself, pasted verbatim into pages.
- `plugins/artifact-annotate/hooks/register.tsx`: the system prompt section (`prompt.compose`) and the `/annotate` command.
- `plugins/artifact-annotate/hooks/register.test.ts`: tests for the hooks module.
- `docs/make-icon.js`: draws `plugins/artifact-annotate/.claude-plugin/icon.png` (`node docs/make-icon.js`, needs Playwright).

## Rules

- **Snippet:** keep it self-contained. No network requests, no external scripts, fonts or images, and no capability declarations. Keep the settings block (`VERDICTS`, `HEADER`, `WITH_HEADINGS`, `ROOT`) at the top of its script.
- **Copied format:** keep it stable. `SKILL.md` and users rely on the header line `Annotations on the artifact above:`, numbering in page order, `> quote`, then the verdict and an optional ` — note`. If it changes, update the snippet, `SKILL.md`, both READMEs and the tests together.
- **Rule text:** the wording in `register.tsx` (`ruleFor`, `describe`) and `SKILL.md` must agree. The tests check phrases from both.
- **Plugin folder:** keep large files out of `plugins/artifact-annotate/`, because everything in it is installed. The directory refuses files over 256 KiB.
- **Hooks module:** pass `$` only to functions declared at the top level of `register.tsx`; `claude plugin validate` refuses anything else.

## Releasing a version

1. Raise the version in all three places together:
   - `plugins/artifact-annotate/.claude-plugin/plugin.json` (`version`)
   - the version badge in `README.md`
   - the first line and `version:` in `annotate-snippet.html`
2. Run, and fix anything they report:
   - `claude plugin validate .`
   - `claude plugin validate plugins/artifact-annotate --profile directory`
   - `claude plugin test plugins/artifact-annotate`
3. Scan for keys and tokens before every push.
4. Push to `main`. Users get the new version through `/plugin` update, and the plugin directory picks up changes on `main`.

Raise the version for any change to the plugin folder, including documentation inside it. Changes outside the plugin folder need no new version.
