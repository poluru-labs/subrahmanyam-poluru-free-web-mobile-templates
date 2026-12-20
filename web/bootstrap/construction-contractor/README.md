# Keelframe — Construction contractor (Bootstrap)

Fictional Austin contractor with six sample projects, six service lanes, four crew cards, and a quote note kept in the browser.

## Screenshot

![construction-contractor full page preview](assets/images/bootstrap-construction-contractor-full-page.png)

**Brand:** `#D92C54` · **Fonts:** Roboto, Lato, Open Sans

## Features

- Six project cards with type filters and search
- Shortlist stored in `localStorage`
- Quote notes stored in `localStorage`; nothing is emailed and no bid is opened
- Six service lanes, four process steps, four crew cards, FAQ, and contact
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/bootstrap/construction-contractor/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, shortlist, local quote notes, menu |
| `assets/favicon.svg` | Brand icon |

## Author

Subrahmanyam Poluru — [polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The crew, projects, and quote notes are fictional. Forms do not send email, open a bid, or take payment.
