# CommandPost

This repository contains the CommandPost website.

You can learn more on the [CommandPost website](https://commandpost.fcp.cafe).

## Previewing URL changes

Retype publishes `docs/commandpost-v2/` and `docs/commandpost-v3/` at `/v2/` and `/v3/`.
The folder and introduction permalinks in each section share the same URL.
Link to the source Markdown file and Retype will use its published URL.

To preview the old URLs as well, run these commands from the repository root.

```sh
python3 .github/scripts/generate-redirects.py docs
retype start docs
```

The publishing workflow generates the hidden redirect pages in `docs/legacy-redirects/`
before each build. Re-run the script locally after adding pages.

The generator preserves the old `/commandpost-v2/` and `/commandpost-v3/` URLs.
Its `UNVERSIONED` list also maps the files and folders that were published at
the site root before the version split. The shared `/faq/`, `/release-notes/`
and `/system-requirements/` links go to v3. The homepage, `/helper/`, `/privacy/`
and `/support/` have their own hidden redirects directly in `docs/`.

After generating the redirects, run the site checks against a local build with Node.js 24.

```sh
DOTNET_PROCESSOR_COUNT=1 retype build docs
RETYPE_OUTPUT_PATH=docs/.retype node --test
```

Keep the blank line before the divider in `docs/_includes/bottom.md`. Retype appends
this footer to Markdown before parsing the result. Trimming whitespace around the
opening condition can join the divider to a page's last line and turn a closing
frontmatter delimiter into `------`.
