# Elevate Awards — Nomination & Judging Platform

A sample awards page with six categories, four screening rows, four reviewer cards, and three finalist cards. Built with HTML, CSS, JavaScript, Bootstrap 5, Bootstrap Icons, and Manrope.

## Screenshot

![elevate-awards full page preview](assets/images/bootstrap-elevate-awards-full-page.png)

## Brand Colors

| Token | Value | Use |
|---|---|---|
| Primary | `#AF0404` | Headings, CTAs, key highlights |
| Secondary | `#46B5D1` | Accents and supporting UI |
| Muted | `#525252` | Body text and supporting labels |
| Soft bg | `#f5fafc` | Section contrast |

Solid colors only. Custom classes use the `ea-` prefix (e.g. `.ea-hero`, `.ea-scorecard`).

## Features

- Sticky responsive navbar with smooth scrolling
- Skip-to-content link and back-to-top control
- Deadline countdown for the sample Community Impact date
- Overview counters that match the cards and table on the page
- Five-step sample workflow
- Searchable screening table with four rows
- Category search and status filters for six cards
- Four reviewer cards
- Weighted scoring rubric
- Three finalist cards
- Nomination form with validation, character counter, and a local draft
- FAQ accordion

## File Structure

```text
elevate-awards/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Getting Started

```bash
cd web/bootstrap/elevate-awards
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Sections

1. Hero — sample counts from this page
2. Overview — screening rows, categories, reviewers, finalists, workflow steps
3. Workflow — five sample steps
4. Eligibility — four screening rows
5. Categories — six sample cards
6. Reviewers — four sample cards
7. Scoring — weighted rubric
8. Finalists — three sample cards
9. Insights — counts from the table and cards
10. Nomination form — stays on this page
11. FAQ
12. CTA + Footer

## Customization

Edit CSS variables in `assets/css/style.css`:

```css
:root {
  --ea-primary: #AF0404;
  --ea-secondary: #46B5D1;
  --ea-muted: #525252;
}
```

Update counters via `data-target` on `.ea-counter` so they match the cards on the page. The nomination form keeps a draft in this browser and does not submit a nomination.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 5.3.3 (CDN)
- Bootstrap Icons 1.11.3 (CDN)
- Google Fonts — Manrope

## Author

**Subrahmanyam Poluru**

- Website: [https://polurus.com](https://polurus.com)
- Email: [mail.spoluru@gmail.com](mailto:mail.spoluru@gmail.com)

Part of the Free Web & Mobile Templates collection.

## License

MIT — free to use and customize.
