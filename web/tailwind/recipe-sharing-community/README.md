# Simmerbox — Recipe sharing community

Fictional recipe page with eight sample dishes. Brand color **#CA6180**. Fonts: Roboto (headings), Lato (UI), Open Sans (body).

## Screenshot

![recipe-sharing-community full page preview](assets/images/tailwind-recipe-sharing-community-full-page.png)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/recipe-sharing-community/`

## Customize

- `index.html` — recipes, cooks, and page structure
- `assets/css/style.css` — layout helpers (`rs-*` prefix)
- `assets/js/script.js` — filters, saved recipes, local cooking notes
- `assets/favicon.svg` — tab icon

No build step. Tailwind v4 loads from CDN; Bootstrap Icons and Google Fonts load from CDN.

## Page behavior

Simmerbox is fictional. Saved recipes and cooking notes stay in this browser. Forms do not create accounts, upload files, or send mail.

## Author

[Subrahmanyam Poluru](https://polurus.com) · mail.polurus@gmail.com
