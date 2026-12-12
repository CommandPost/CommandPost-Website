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
