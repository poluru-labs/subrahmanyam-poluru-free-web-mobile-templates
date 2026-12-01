#!/usr/bin/env python3
"""Insert local full-page screenshot blocks in READMEs and rebuild index.html."""
from __future__ import annotations

import html
import re
from pathlib import Path

TAILWIND_ROOT = Path(__file__).resolve().parents[1]

CATEGORY_RULES: list[tuple[str, str, str]] = [
    (r"dashboard|kpi|metrics|inventory|crm|crypto|finance|founder|startup", "dashboard", "bi-speedometer2"),
    (r"hotel|restaurant|travel|wedding|event|booking|flights", "hospitality", "bi-building"),
    (r"doctor|health|telehealth|pharmacy|pet|gym", "healthcare", "bi-heart-pulse-fill"),
    (r"school|course|mentor|education", "education", "bi-mortarboard-fill"),
    (r"ecommerce|marketplace|store|pharmacy", "commerce", "bi-bag-fill"),
    (r"chat|teams", "saas", "bi-chat-dots-fill"),
    (r"legal|insurance|hr-|consulting", "business", "bi-briefcase-fill"),
    (r"portfolio|creative|researcher|awards|magazine|podcast|webdesign", "creative", "bi-brush-fill"),
    (r"security|network", "security", "bi-shield-lock-fill"),
    (r"non-profit|sustainable|community|forum", "nonprofit", "bi-globe2"),
    (r"logistics|construction|repair|cleaning|laundry|storage|logistics", "operations", "bi-truck"),
    (r"real-estate|interior", "real-estate", "bi-house-heart-fill"),
    (r"recruitment|project", "productivity", "bi-kanban-fill"),
]


def list_slugs() -> list[str]:
    return sorted(
        p.name
        for p in TAILWIND_ROOT.iterdir()
        if p.is_dir()
        and p.name not in {"assets", "scripts"}
        and (p / "index.html").is_file()
    )


def parse_title(readme: Path) -> tuple[str, str]:
    text = readme.read_text(encoding="utf-8")
    title = readme.parent.name.replace("-", " ").title()
    blurb = "Tailwind CSS v4 multi-page demo."
    if m := re.search(r"^# (.+)$", text, re.M):
        raw = m.group(1).strip()
        if " — " in raw:
            title, rest = raw.split(" — ", 1)
            title, blurb = title.strip(), rest.strip()
        elif " - " in raw:
            title, rest = raw.split(" - ", 1)
            title, blurb = title.strip(), rest.strip()
        else:
            title = raw
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("!") or s.startswith("|") or s.startswith("```"):
            continue
        if s.startswith("**") and s.endswith("**"):
            continue
        blurb = s[:160] + ("…" if len(s) > 160 else "")
        break
    return title, blurb


def category_for(slug: str) -> tuple[str, str]:
    for pattern, label, icon in CATEGORY_RULES:
        if re.search(pattern, slug):
            return label, icon
    return "business", "bi-layout-text-window"


def page_count(slug: str) -> int:
    folder = TAILWIND_ROOT / slug
    return len(list(folder.glob("*.html")))


def upsert_readme_screenshot(slug: str) -> None:
    readme = TAILWIND_ROOT / slug / "README.md"
    text = readme.read_text(encoding="utf-8")
    shot = f"assets/images/tailwind-{slug}-full-page.png"
    block = (
        f"## Screenshot\n\n"
        f"![{slug} full page preview]({shot})\n"
    )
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


def build_table_rows(slugs: list[str]) -> str:
    rows: list[str] = []
    for slug in slugs:
        title, blurb = parse_title(TAILWIND_ROOT / slug / "README.md")
        cat, icon = category_for(slug)
        pages = page_count(slug)
        page_label = "1 Page" if pages == 1 else f"{pages} Pages"
        preview = f"{slug}/assets/images/tailwind-{slug}-full-page.png"
        rows.append(
            f"""            <tr>
              <td>
                <a href="{preview}" class="template-preview" target="_blank" rel="noopener noreferrer">
                  <img src="{html.escape(preview)}" alt="" width="140" height="88" loading="lazy" />
                </a>
              </td>
              <td>
                <div class="template-name">
                  <span class="template-icon"><i class="bi {icon}"></i></span>
                  <div>
                    <strong>{html.escape(title)}</strong>
                    <small>{html.escape(blurb)}</small>
                  </div>
                </div>
              </td>
              <td><span class="table-tag {html.escape(cat)}">{html.escape(cat.replace('-', ' ').title())}</span></td>
              <td>{page_label}</td>
              <td>Tailwind CSS v4</td>
              <td><a href="{slug}/index.html" class="demo-link" target="_blank" rel="noopener noreferrer"><i class="bi bi-play-circle-fill"></i> Live Demo</a></td>
            </tr>"""
        )
    return "\n".join(rows)


def rebuild_index(slugs: list[str]) -> None:
    index_path = TAILWIND_ROOT / "index.html"
    text = index_path.read_text(encoding="utf-8")
    text = re.sub(
        r"<meta name=\"description\" content=\"[^\"]*\"",
        f'<meta name="description" content="Browse {len(slugs)} free Tailwind CSS v4 templates by Subrahmanyam Poluru — dashboards, booking, healthcare, education, and business sites with local full-page previews."',
        text,
        count=1,
    )
    text = re.sub(
        r"<p class=\"section-count\"><span>\d+</span> Templates Available</p>",
        f'<p class="section-count"><span>{len(slugs)}</span> Templates Available</p>',
        text,
        count=1,
    )
    thead = """          <thead>
            <tr>
              <th>Preview</th>
              <th>Template</th>
              <th>Category</th>
              <th>Pages</th>
              <th>Stack</th>
              <th>Demo</th>
            </tr>
          </thead>"""
    text = re.sub(
        r"<thead>.*?</thead>",
        thead,
        text,
        count=1,
        flags=re.S,
    )
    tbody = build_table_rows(slugs)
    text = re.sub(
        r"<tbody>.*?</tbody>",
        f"<tbody>\n{tbody}\n          </tbody>",
        text,
        count=1,
        flags=re.S,
    )
    index_path.write_text(text, encoding="utf-8")


def main() -> None:
    slugs = list_slugs()
    for slug in slugs:
        upsert_readme_screenshot(slug)
    rebuild_index(slugs)
    print(f"Updated {len(slugs)} README files and index.html")


if __name__ == "__main__":
    main()