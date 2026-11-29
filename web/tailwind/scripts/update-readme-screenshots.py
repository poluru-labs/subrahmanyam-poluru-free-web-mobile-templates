#!/usr/bin/env python3
"""Add or refresh ## Screenshot in each web/tailwind template README."""
from __future__ import annotations

import re
from pathlib import Path

TAILWIND_ROOT = Path(__file__).resolve().parents[1]


def list_slugs() -> list[str]:
    return sorted(
        p.name
        for p in TAILWIND_ROOT.iterdir()
        if p.is_dir()
        and p.name not in {"assets", "scripts"}
        and (p / "index.html").is_file()
    )


def upsert_readme_screenshot(slug: str) -> None:
    readme = TAILWIND_ROOT / slug / "README.md"
    if not readme.is_file():
        return
    text = readme.read_text(encoding="utf-8")
    shot = f"assets/images/tailwind-{slug}-full-page.png"
    block = f"## Screenshot\n\n![{slug} full page preview]({shot})\n"
    if re.search(r"^## Screenshot\b", text, re.M):
        text = re.sub(
            r"^## Screenshot\b.*?(?=^## |\Z)",
            block + "\n",
            text,
            count=1,
            flags=re.M | re.S,
        )
    else:
        lines = text.splitlines()
        insert_at = 0
        for i, line in enumerate(lines):
            if line.startswith("# "):
                insert_at = i + 1
                break
        while insert_at < len(lines) and not lines[insert_at].strip():
            insert_at += 1
        while (
            insert_at < len(lines)
            and lines[insert_at].strip()
            and not lines[insert_at].startswith("#")
        ):
            insert_at += 1
        lines[insert_at:insert_at] = ["", block.rstrip(), ""]
        text = "\n".join(lines)
        if not text.endswith("\n"):
            text += "\n"
    readme.write_text(text, encoding="utf-8")


def rename_legacy_shots(slug: str) -> None:
    images = TAILWIND_ROOT / slug / "assets" / "images"
    if not images.is_dir():
        return
    old = images / f"bootstrap-{slug}-full-page.png"
    new = images / f"tailwind-{slug}-full-page.png"
    if old.is_file() and not new.is_file():
        old.rename(new)


def main() -> None:
    slugs = list_slugs()
    for slug in slugs:
        rename_legacy_shots(slug)
        upsert_readme_screenshot(slug)
    print(f"Updated {len(slugs)} README files")


if __name__ == "__main__":
    main()