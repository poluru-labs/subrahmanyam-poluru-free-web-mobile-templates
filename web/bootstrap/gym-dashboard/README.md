# Forge Athletic — Gym Dashboard

A Bootstrap 5 gym dashboard with six class rows, six member cards, four trainers, and three plans. The pages are static. Notes stay in the browser. Nothing is booked, frozen, checked in, or sent.

## Screenshot

![gym-dashboard full page preview](assets/images/bootstrap-gym-dashboard-full-page.png)

## Brand Colors

| Token | Value | Use |
|---|---|---|
| Primary | `#FF5A5A` | Buttons, active nav, highlights |
| Ink | `#161311` | Sidebar, headings |
| Canvas | `#F3EFE8` | Page background |
| Surface | `#fffcf8` | Cards |

Custom classes use the `gxd-` prefix (e.g. `.gxd-sidebar`, `.gxd-card`).

## Pages

| File | Description |
|---|---|
| `index.html` | Six class rows, four zone names, and sample notes |
| `members.html` | Six member cards with plan and status filters |
| `trainers.html` | Four trainer cards |
| `classes.html` | Six class rows. Seat notes stay on the page |
| `checkins.html` | Name picker. No gate opens |
| `memberships.html` | Three plans. No dues are collected |
| `about.html` | Template notes and tokens |
| `contact.html` | Note form. Nothing is sent |
| `documentation.html` | In-template documentation |

## Features

- Fixed dark sidebar on desktop; overlay drawer on mobile
- Skip link and a clock label on the dashboard
- Member, trainer, and class search and filters
- Check-in form validation with a toast that says no gate opened
- Class and member notes stay on the page
- Empty states when filters match nothing

## File Structure

```text
gym-dashboard/
├── index.html
├── members.html
├── trainers.html
├── classes.html
├── checkins.html
├── memberships.html
├── about.html
├── contact.html
├── documentation.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Getting Started

```bash
cd web/bootstrap/gym-dashboard
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Customization

1. Update the club name, staff, and sample members in the HTML pages.
2. Change theme tokens in `assets/css/style.css` (`:root`).
3. Keep `data-plan` / `data-status` attributes aligned with filter `<select>` values.
4. Forms on these pages do not send mail or record a visit.

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.polurus@gmail.com
