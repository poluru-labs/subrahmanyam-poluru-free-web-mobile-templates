#!/usr/bin/env python3
"""Generate notes.html — category index of all web/ templates."""
from __future__ import annotations

import html
import json
import re
from collections import defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
WEB = REPO / "web"
GITHUB = "https://github.com/poluru-labs/subrahmanyam-poluru-free-web-mobile-templates/tree/main/web"

SKIP_PREFIX = (
    "#",
    "**",
    "```",
    "|",
    "[",
    "Created by",
    "Built with",
    "Copy this",
    "Modern React",
    "Modern Vue",
    "##",
)


def parse_gallery_index(path: Path, stack: str) -> list[dict]:
    text = path.read_text()
    rows: list[dict] = []
    for chunk in re.findall(r"<tr>\s*(.*?)\s*</tr>", text, re.S):
        if "demo-link" not in chunk:
            continue
        m_href = re.search(r'<a href="([^"]+)" class="demo-link"', chunk)
        if not m_href:
            m_href = re.search(r'class="demo-link"[^>]*href="([^"]+)"', chunk)
        m_name = re.search(r"<strong>([^<]+)</strong>", chunk)
        m_cat = re.search(r'class="table-tag[^"]*">([^<]+)</span>', chunk)
        m_small = re.search(r"<small>([^<]*)</small>", chunk)
        if not m_href or not m_name:
            continue
        rows.append(
            {
                "stack": stack,
                "folder": m_href.group(1).split("/")[0],
                "name": html.unescape(m_name.group(1).strip()),
                "category": html.unescape(m_cat.group(1).strip()) if m_cat else "General",
                "summary": re.sub(r"\*\*", "", html.unescape(m_small.group(1).strip()))
                if m_small
                else "",
            }
        )
    return rows


def slug_category(folder: str) -> str:
    f = folder.lower()
    if f.startswith("enterprise") or f in {
        "github-contribution-tracker",
        "online-jewellery-dashboard",
        "wealthtrack-dashboard",
        "founder-metrics-dashboard-app",
        "modern-admin-dashboard",
        "modern-admin-network-dashboard",
        "gym-dashboard",
    }:
        return "Enterprise & admin"
    if any(
        k in f
        for k in (
            "dashboard",
            "metrics",
            "kpi",
            "analytics",
            "inventory",
            "warehouse",
            "logistics",
            "crm",
            "crypto",
            "budget",
        )
    ):
        return "Analytics & operations"
    if any(
        k in f
        for k in (
            "booking",
            "reservation",
            "hotel",
            "restaurant",
            "travel",
            "wedding",
            "appointment",
            "rental",
            "coworking",
            "trainer",
            "salon",
            "cleaning",
            "storage",
            "flights",
            "ticketing",
        )
    ):
        return "Booking & scheduling"
    if any(
        k in f
        for k in (
            "ecommerce",
            "marketplace",
            "storefront",
            "pharmacy",
            "bookstore",
            "subscription",
            "jewellery",
            "farmer",
            "delivery",
            "food",
            "meal",
        )
    ):
        return "Commerce & marketplaces"
    if any(
        k in f
        for k in ("health", "doctor", "clinic", "telehealth", "pet", "veterinary", "fitness")
    ):
        return "Healthcare & wellness"
    if any(
        k in f
        for k in (
            "school",
            "university",
            "teacher",
            "student",
            "course",
            "lesson",
            "lms",
            "gradebook",
            "tutor",
            "bootcamp",
            "quiz",
            "study",
            "language",
        )
    ):
        return "Education & learning"
    if any(
        k in f
        for k in ("legal", "contract", "insurance", "invoice", "receipt", "expense", "financial", "advisor")
    ):
        return "Finance & legal"
    if any(k in f for k in ("support", "helpdesk", "customer", "email", "meeting", "chat")):
        return "Customer experience"
    if any(
        k in f
        for k in (
            "marketing",
            "seo",
            "social",
            "campaign",
            "brand",
            "presentation",
            "podcast",
            "video",
            "image",
            "photo",
            "voice",
            "writing",
            "interior",
            "design",
        )
    ):
        return "Content & creative"
    if any(
        k in f
        for k in (
            "portfolio",
            "creative",
            "webdesign",
            "magazine",
            "news",
            "forum",
            "community",
            "nonprofit",
            "volunteer",
            "disaster",
            "public",
            "research",
        )
    ):
        return "Publishing & community"
    if any(
        k in f
        for k in (
            "construction",
            "repair",
            "energy",
            "sustainable",
            "real-estate",
            "property",
            "job",
            "recruit",
            "hr",
            "consulting",
            "auto",
        )
    ):
        return "Industry & services"
    return "AI & data workflows"


def readme_summary(text: str) -> str:
    for line in text.splitlines():
        s = line.strip()
        if not s or any(s.startswith(p) for p in SKIP_PREFIX):
            continue
        if len(s) >= 24:
            return s[:240]
    return ""


def meta_spa(stack: str, folder: str) -> tuple[str, str]:
    base = WEB / stack / folder
    name = folder.replace("-", " ").title()
    summary = ""
    from_env = False

    if stack == "angular":
        envts = base / "src/environments/environment.ts"
        if envts.exists():
            t = envts.read_text()
            if m := re.search(r"brand:\s*'([^']*)'", t):
                name = m.group(1)
                from_env = True
            m_tag = re.search(r"tagline:\s*'([^']*)'", t)
            m_brow = re.search(r"eyebrow:\s*'([^']*)'", t)
            if m_tag and len(m_tag.group(1)) >= 20:
                summary = m_tag.group(1)
            elif m_brow and len(m_brow.group(1)) >= 12:
                summary = m_brow.group(1)

    env = base / ".env.example"
    if env.exists() and (m := re.search(r"VITE_APP_NAME=(.+)", env.read_text())):
        name = m.group(1).strip()
        from_env = True

    readme = base / "README.md"
    if readme.exists():
        text = readme.read_text()
        if not from_env and (m := re.search(r"^# (.+)$", text, re.M)):
            title = m.group(1).strip()
            if title.lower() not in ("angular starter", "vue starter", "react starter"):
                name = title.split(" — ", 1)[0].split(" - ", 1)[0].strip()
        if not summary:
            summary = readme_summary(text)

    return name, summary


def collect_entries() -> list[dict]:
    entries = parse_gallery_index(WEB / "bootstrap/index.html", "bootstrap")
    entries += parse_gallery_index(WEB / "tailwind/index.html", "tailwind")
    for stack in ("angular", "vue", "react"):
        for p in sorted((WEB / stack).iterdir()):
            if not p.is_dir() or p.name in {"assets", "scripts"} or p.name.startswith("."):
                continue
            n, s = meta_spa(stack, p.name)
            entries.append(
                {
                    "stack": stack,
                    "folder": p.name,
                    "name": n,
                    "category": slug_category(p.name),
                    "summary": s,
                }
            )
    return entries


def cat_id(cat: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", cat.lower()).strip("-")


def render_html(entries: list[dict]) -> str:
    by_cat: dict[str, list[dict]] = defaultdict(list)
    for e in entries:
        by_cat[e["category"]].append(e)
    for cat in by_cat:
        by_cat[cat].sort(key=lambda x: (x["name"].lower(), x["stack"], x["folder"]))

    total = len(entries)
    cat_order = sorted(by_cat, key=lambda c: (-len(by_cat[c]), c.lower()))
    ordered = [e for cat in cat_order for e in by_cat[cat]]
    esc = html.escape

    parts: list[str] = [
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '  <meta charset="UTF-8" />',
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        f"  <title>Web templates catalog — {total} templates</title>",
        '  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />',
        "  <style>",
        "    body { background: #f6f7f9; }",
        "    main { max-width: 960px; }",
        "    .stack-pill { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; }",
        "    table { font-size: 0.95rem; }",
        "    td small, .article-meta { color: #6c757d; }",
        "    .toc a { text-decoration: none; }",
        "  </style>",
        "</head>",
        "<body>",
        '  <main class="container py-5">',
        '    <header class="mb-4">',
        '      <p class="text-uppercase text-secondary small fw-semibold mb-2">Repository notes</p>',
        '      <h1 class="display-6 fw-bold">Article titles by template category</h1>',
        f'      <p class="lead mb-0">Bootstrap table of <strong>{total}</strong> templates under <code>web/</code>.</p>',
        "    </header>",
        '    <nav class="mb-4 toc" aria-label="Template categories">',
        '      <h2 class="h5">Template categories</h2>',
        '      <ul class="list-inline mb-0">',
    ]
    for cat in cat_order:
        parts.append(
            f'        <li class="list-inline-item me-3 mb-2"><a href="#{cat_id(cat)}">{esc(cat)}</a> <span class="badge text-bg-secondary">{len(by_cat[cat])}</span></li>'
        )
    parts += [
        "      </ul>",
        "    </nav>",
        '    <div class="table-responsive">',
        '      <table class="table table-bordered table-hover table-striped bg-white align-middle">',
        '        <caption class="caption-top">Article title and template category for each web template</caption>',
        '        <thead class="table-light">',
        "          <tr>",
        '            <th scope="col" class="text-end" style="width:4rem">#</th>',
        '            <th scope="col">Article title</th>',
        '            <th scope="col">Template categories</th>',
        "          </tr>",
        "        </thead>",
        "        <tbody>",
    ]

    seen_cat: set[str] = set()
    for i, e in enumerate(ordered, 1):
        link = f"{GITHUB}/{e['stack']}/{e['folder']}"
        row_id = f' id="{cat_id(e["category"])}"' if e["category"] not in seen_cat else ""
        seen_cat.add(e["category"])
        parts.append(
            f'          <tr{row_id}>'
            f'<th scope="row" class="text-end">{i}</th>'
            "<td>"
            f"<div class=\"fw-semibold\">{esc(e['name'])}</div>"
            '<div class="article-meta small mt-1">'
            f'<span class="badge text-bg-light border stack-pill me-1">{esc(e["stack"])}</span>'
            f'<a href="{link}">{esc(e["folder"])}</a>'
            "</div>"
            "</td>"
            f"<td>{esc(e['category'])}</td>"
            "</tr>"
        )

    parts += [
        "        </tbody>",
        "      </table>",
        "    </div>",
        "  </main>",
        "</body>",
        "</html>",
    ]
    return "\n".join(parts) + "\n"


def main() -> None:
    entries = collect_entries()
    (REPO / "notes.html").write_text(render_html(entries), encoding="utf-8")
    print(json.dumps({"templates": len(entries), "output": str(REPO / "notes.html")}))


if __name__ == "__main__":
    main()