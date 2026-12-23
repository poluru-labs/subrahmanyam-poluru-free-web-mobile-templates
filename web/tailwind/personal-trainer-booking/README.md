# TrainHarbor — Personal trainer booking (Tailwind v4)

Fictional trainer page with six sample coaches. Brand color **#007DCC**.

## Screenshot

![personal-trainer-booking full page preview](assets/images/tailwind-personal-trainer-booking-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — UI / labels
- **Open Sans** — body

## Features

- Sticky utility bar and navigation with a mobile menu
- Coach grid with specialty filters (Strength, Endurance, Mobility)
- Favorites and session notes kept in `localStorage`
- Time-slot picker on this page
- Plans, studio info, FAQ, and contact notes
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/personal-trainer-booking/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, Tailwind `@theme`, content |
| `assets/css/style.css` | Grid, slots, toast, reveal |
| `assets/js/script.js` | Filters, session notes, favorites |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. Coaches are fictional. Forms keep notes in this browser and do not book a session or send mail.
