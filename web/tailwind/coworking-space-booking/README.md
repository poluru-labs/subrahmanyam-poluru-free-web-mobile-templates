# Workbay — Coworking space booking

Fictional Harbor Studios layout with six sample spaces, three location cards, three plan cards, and a hold note kept in the browser. Brand color **#8D0B41**.

## Screenshot

![coworking-space-booking full page preview](assets/images/tailwind-coworking-space-booking-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Type filters and search across the six sample spaces
- Bookmarks in `localStorage` when the browser allows it
- Save hold note keeps a note on this page; no desk is reserved
- Tour and contact forms stay in the browser; nothing is emailed
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/coworking-space-booking/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample spaces |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, bookmarks, local hold notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The spaces, locations, and hold notes are fictional. Forms do not send email, charge a card, or reserve a desk.
