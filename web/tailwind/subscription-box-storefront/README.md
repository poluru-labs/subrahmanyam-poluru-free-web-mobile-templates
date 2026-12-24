# BoxHarbor — Subscription box storefront

Fictional Harbor City storefront with six sample boxes. Brand color **#000080**.

## Screenshot

![subscription-box-storefront full page preview](assets/images/tailwind-subscription-box-storefront-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — UI / labels
- **Open Sans** — body

## Features

- Sticky utility bar and navigation with a mobile menu
- Six sample boxes with four category filters and search
- Watchlist and cart count kept in `localStorage`
- Preference, gift, and contact notes kept in this browser
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/subscription-box-storefront/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample boxes |
| `assets/css/style.css` | Grid, toast, reveal |
| `assets/js/script.js` | Filters, cart count, watchlist, local notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. Boxes and prices are fictional. Forms keep notes in this browser and do not bill, ship, or send mail.
