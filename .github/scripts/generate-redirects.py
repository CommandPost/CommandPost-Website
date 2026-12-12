"""Generate hidden Retype redirects for the original and versioned URLs."""

import sys
from pathlib import Path

# Files and whole folders originally published at the site root. Keep the
# shared FAQ, release notes and system requirements on the current version.
UNVERSIONED = {
    "commandpost-v2": {
        "api-references", "control-surfaces", "developer", "final-cut-pro",
        "interface", "preferences", "scripting", "toolbox", "watch-folders",
        "download.md", "installation.md", "sponsor.md", "uninstall.md", "videos.md",
    },
    "commandpost-v3": {
        "bugtracker.md", "contribute.md", "credits.md", "faq.md",
        "release-notes.md", "system-requirements.md", "wishlist.md",
    },
}


def redirect(path, target):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(f"---\nvisibility: hidden\nredirect: /{target}\n---\n", encoding="utf-8")


def main(docs):
    redirects = docs / "legacy-redirects"
    redirects.mkdir(exist_ok=True)
    # Mirror the original paths under a hidden folder mounted at the site root.
    (redirects / "index.yml").write_text("visibility: hidden\npermalink: /\n", encoding="utf-8")

    for section, unversioned in UNVERSIONED.items():
        redirect(redirects / section / "index.md", f"{section}/introduction.md")
        for page in (docs / section).rglob("*.md"):
            # Both aliases point at the source so Retype resolves them directly
            # to its current permalink, even when the page is a folder index.
            source = page.relative_to(docs).as_posix()
            redirect(redirects / source, source)
            relative = page.relative_to(docs / section)
            if relative.parts[0] in unversioned:
                redirect(redirects / relative, source)

    # The former footer and snippets library linked here.
    redirect(redirects / "commandpost-v2/contribute.md", "commandpost-v3/contribute.md")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
