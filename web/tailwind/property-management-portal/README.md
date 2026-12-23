# Parkline — Property management portal

Fictional property page with six sample buildings. Brand color **#C2D099**. Fonts: Roboto (headings), Lato (UI), Open Sans (body).

## Screenshot

![property-management-portal full page preview](assets/images/tailwind-property-management-portal-full-page.png)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/property-management-portal/`

## Customize

- `index.html` — copy, buildings, and structure
- `assets/css/style.css` — layout helpers (`pm-*` prefix)
- `assets/js/script.js` — filters, watchlist, local maintenance notes
- `assets/favicon.svg` — tab icon

No build step. Tailwind v4 loads from CDN; Bootstrap Icons and Google Fonts load from CDN.

## Page behavior

Parkline is fictional. The six buildings list 142 sample units. Watchlist items and maintenance notes stay in this browser. Forms do not collect rent, send mail, or call a vendor.

## Author

[Subrahmanyam Poluru](https://polurus.com) · mail.polurus@gmail.com
