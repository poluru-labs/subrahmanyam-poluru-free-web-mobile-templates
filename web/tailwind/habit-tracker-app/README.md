# StreakHarbor — Habit tracker app (Tailwind v4)

Fictional Harbor Households tracker with four sample rituals, 28 weekly checks, three routine cards, and three plan cards. Brand color **#B8892D**. Fonts: **Roboto** (headings), **Lato** (UI), **Open Sans** (body).

## Screenshot

![habit-tracker-app full page preview](assets/images/tailwind-habit-tracker-app-full-page.png)

## Features

- Sticky navigation with mobile menu
- Weekly habit grid with four sample rituals (localStorage)
- Progress bar and completion counts out of 28
- Journal note saved in this browser
- Three routine cards and three plan cards
- Local note forms that stay on the page; nothing is sent
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/web/tailwind/habit-tracker-app/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, four sample rituals, and local note forms |
| `assets/css/style.css` | Habit grid, progress bar, and form validation |
| `assets/js/script.js` | Habit checks, journal, and local note forms |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The rituals, routines, and plans are fictional. Checks and notes stay in this browser.
