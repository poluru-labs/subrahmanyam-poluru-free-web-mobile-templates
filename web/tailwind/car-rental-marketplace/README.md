# Keyline — Car rental marketplace

Fictional Harbor Mobility layout with six sample cars, three location cards, two host cards, and a hold note kept in the browser. Brand color **#F4CE14**.

## Screenshot

![car-rental-marketplace full page preview](assets/images/tailwind-car-rental-marketplace-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Search form that filters the six sample cars
- Class filters and text search
- Saved hearts in `localStorage` when the browser allows it
- Hold notes stay on the page; no vehicle is reserved and no card is charged
- Contact form stays in the browser; nothing is emailed
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/car-rental-marketplace/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample fleet |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, favorites, hold notes, contact |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The cars, hosts, and hold notes are fictional. Forms do not send email, reserve a car, or take payment.
