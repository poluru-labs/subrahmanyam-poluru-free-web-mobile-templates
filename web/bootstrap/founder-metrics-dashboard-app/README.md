# Founder Metrics Dashboard — Blvd

A Bootstrap 5 metrics page with eight KPI cards, five growth blocks, five name badges, and three advisor cards. The numbers are sample figures printed on the page. A draft can be copied or saved as a text file. This page does not send mail.

## Screenshot

![founder-metrics-dashboard-app full page preview](assets/images/bootstrap-founder-metrics-dashboard-app-full-page.png)

## Brand Colors

| Token | Value | Use |
|---|---|---|
| Primary | `#0D63A5` | Brand, headings, primary buttons |
| Secondary | `#21E6C1` | Secondary emphasis |
| Amber | `#C27803` | Caution highlights |
| Soft bg | `#F2F5F7` | Section contrast |

Solid colors only.

Custom classes use the `fm-` prefix (e.g. `.fm-hero`, `.fm-kpi-card`).

## Features

- Sticky navbar with section links
- Skip-to-content link and back-to-top control
- Period chips and a monthly or quarterly view
- Eight KPI cards. Trend labels read Sample
- Copy the draft, save a text file, print the page
- Draft modal. Copying keeps the text here. Opening a mail draft uses the browser mail app
- Growth blocks with CSS bars
- Sample raise figures and a milestone list
- Finance table and a CSV save in the browser
- Segment table search
- Asks checklist stored in the browser
- Cash and burn helper
- Toast messages say nothing was emailed

## File Structure

```text
founder-metrics-dashboard-app/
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
cd web/bootstrap/founder-metrics-dashboard-app
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Sections

1. Hero — Blvd, eight KPI cards, period controls
2. KPIs — eight sample cards
3. Growth — five sample trend blocks
4. Fundraising — sample raise figures
5. Finance — sample revenue and expense rows
6. Customers — sample channel and segment rows
7. Product and team — sample roadmap and hiring notes
8. Update notes — highlights, risks, asks, milestones
9. Names — five badges and three advisor cards
10. Tools — cash and burn helper, draft shortcuts
11. Draft — copy the sample figures
12. Footer — contact and copyright

## Customization

1. Update the company name and sample figures in `index.html`.
2. Adjust CSS variables in `assets/css/style.css` (`:root`).
3. Change counter targets with `data-target` / `data-decimals` on `.fm-counter`.
4. Set bar widths with `data-progress` on `.progress-bar`.
5. Drafts on this page are not emailed by the page.

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.spoluru@gmail.com
