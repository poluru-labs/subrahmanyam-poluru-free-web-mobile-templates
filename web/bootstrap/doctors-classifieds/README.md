# DocBoard — Doctors Classifieds

A multi-page sample classifieds board with six listing cards for jobs, clinics, equipment, and CME. Built with Bootstrap 5, Bootstrap Icons, Vite, and `@poluru-labs/enterprise-design-system-wc`.

## Screenshot

![doctors-classifieds full page preview](assets/images/bootstrap-doctors-classifieds-full-page.png)

## Brand

| Token | Value | Use |
|---|---|---|
| Primary | `#0F766E` | Teal CTAs, links, brand mark |
| Soft blue | `#EFF6FF` / `#2563EB` | Accents and info surfaces |
| Green | `#15803D` | Success cues |
| Canvas | `#F8FAFC` | Light page background |
| Surface | `#FFFFFF` | Cards and header |

Custom classes use the `dc-` prefix (e.g. `.dc-hero`, `.dc-listing`, `.dc-card`). Typography: **DM Sans**.

## Pages

| File | Description |
|---|---|
| `index.html` | Home: search, eight category cards, three sample listings |
| `about.html` | Sample board notes and counts |
| `listings.html` | Six filterable classified cards |
| `listing-detail.html` | Detail view with a local contact note |
| `post-classified.html` | Sample listing form |
| `categories.html` | Eight category cards |
| `jobs.html` | Two job cards |
| `clinics.html` | Two clinic cards |
| `equipment.html` | One equipment card |
| `cme-events.html` | One CME card |
| `pricing.html` | Three sample plans |
| `blog.html` | Six sample articles |
| `contact.html` | Contact form that stays on the page |
| `login.html` / `register.html` | Auth forms that do not create a session |
| `dashboard.html` | Three sample ads, two messages, two saved cards |
| `faq.html` | FAQ accordion |
| `terms.html` / `privacy.html` | Legal pages |

## Features

- Sticky header, breadcrumbs on inner pages, skip link, back-to-top
- Listing filters (specialty, location, category, type, search)
- Save, share, and contact actions that stay in this browser
- EDS web components: buttons, cards, inputs, selects, badges, alerts, tabs, modal, pagination, avatars, empty state
- Toast feedback that says nothing was sent, published, or signed in
- Mobile-first Bootstrap grid and utilities

## Getting started

```bash
cd web/bootstrap/doctors-classifieds
npm install
npm run dev
```

Open the URL Vite prints (default [http://localhost:5174](http://localhost:5174)).

```bash
npm run build    # production build → dist/
npm run preview  # preview dist/
```

## File structure

```text
doctors-classifieds/
├── index.html … privacy.html
├── package.json
├── vite.config.js
├── README.md
└── assets/
    ├── css/style.css
    └── js/main.js
```

## Customization

1. Update sample listings in the HTML pages.
2. Adjust theme tokens in `assets/css/style.css` (`:root`).
3. Keep listing `data-*` attributes aligned with filter `<select>` values.
4. Contact, newsletter, post, login, and register forms stay on the page in this demo.

## Author

**Subrahmanyam Poluru**  
[polurus.com](https://polurus.com) · [mail.polurus@gmail.com](mailto:mail.polurus@gmail.com)

Free for personal and commercial use.
