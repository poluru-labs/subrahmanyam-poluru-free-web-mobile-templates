# Pawlane — Pet adoption platform (Tailwind v4)

Fictional adoption page with eight sample companions. Brand color **#FFC349**.

## Screenshot

![pet-adoption-platform full page preview](assets/images/tailwind-pet-adoption-platform-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — UI / labels
- **Open Sans** — body

## Features

- Sticky utility bar and navigation with a mobile menu
- Companion grid with species filters, search, and saved-only view
- Favorites and meet notes kept in `localStorage`
- Visit hours, stories, FAQ, and contact notes
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/pet-adoption-platform/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, Tailwind `@theme`, content |
| `assets/css/style.css` | Grid, toast, reveal, mobile nav |
| `assets/js/script.js` | Filters, favorites, meet notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. People, pets, shelters, and fees are fictional. Forms keep notes in this browser and do not send mail, take payment, or file an adoption.
