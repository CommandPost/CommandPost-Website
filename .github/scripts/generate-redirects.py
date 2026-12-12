"""Generate hidden Retype redirects for the original versioned URLs."""

import sys
from pathlib import Path


def redirect(path, target, permalink=None):
    path.parent.mkdir(parents=True, exist_ok=True)
    metadata = ["---", "visibility: hidden", f"redirect: /{target}"]
    if permalink:
        metadata.append(f"permalink: /{permalink}/")
    path.write_text("\n".join([*metadata, "---", ""]), encoding="utf-8")


def main(docs):
    redirects = docs / "legacy-redirects"
    redirects.mkdir(exist_ok=True)
    (redirects / "index.yml").write_text("visibility: hidden\n", encoding="utf-8")

    for section in ("commandpost-v2", "commandpost-v3"):
        # The redirect tree inherits the old URL prefix. Retype resolves each
        # source .md target to its new permalink, including both introductions.
        redirect(redirects / section / "index.md", f"{section}/introduction.md", section)
        for page in (docs / section).rglob("*.md"):
            source = page.relative_to(docs)
            redirect(redirects / source, source.as_posix())

    # The former footer and snippets library linked here.
    redirect(redirects / "commandpost-v2/contribute.md", "commandpost-v3/contribute.md")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
