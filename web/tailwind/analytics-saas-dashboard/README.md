# Gridline — Analytics SaaS dashboard

Fictional Harbor North desk for Meera Poluru. Eight sample reports, ten sample workspaces, five export jobs, and four source cards. Brand color **#C45C26**.

## Screenshot

![analytics-saas-dashboard full page preview](assets/images/tailwind-analytics-saas-dashboard-full-page.png)

## Fonts

- **Roboto** — headings
- **Open Sans** — body and interface

## Features

- Sidebar with five views: Overview, Reports, Explore, Exports, Sources
- Date-range chips that rewrite the sample KPIs and bar chart
- Report filters and search across eight sample packs
- Explore table with office, plan, channel, and text filters
- Row drill-down built as page nodes
- CSV of visible rows saved in the browser
- Note run, note download, and note refresh actions; nothing talks to a warehouse
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/analytics-saas-dashboard/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Desk layout and sample figures |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Views, filters, drill-down, local CSV |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. Harbor North, the workspaces, and the report owners are fictional. Run, export, and refresh actions do not query a warehouse or send a file.
