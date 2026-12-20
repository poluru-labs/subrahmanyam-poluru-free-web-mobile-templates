# Poluru Studio — Creative portfolio (Bootstrap 5)

Fictional studio site with twelve sample projects, five services, four team cards, and six journal articles. The inquiry form stays in the browser.

## Screenshot

![creative-portfolio full page preview](assets/images/bootstrap-creative-portfolio-full-page.png)

## Run

From the repository root:

```sh
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/web/bootstrap/creative-portfolio/`. Pages use hash URLs such as `#/home`. No package install or build is needed.

## Features

- Twelve project pages with discipline and search filters
- Photography gallery with a lightbox
- Five sample services and four team cards
- Six journal articles
- Inquiry preview that does not send or save the form
- Studio profile text file saved from this browser

## Files

| File | Purpose |
|------|---------|
| `index.html` | Shell, navigation, and dialog |
| `assets/css/style.css` | Layout and studio styles |
| `assets/js/common.js` | Shared helpers, routing, and form preview |
| `assets/js/script.js` | Sample projects, journal, and page markup |
| `assets/images/` | Sample photographs and credits |
| `assets/vendor/` | Local Bootstrap, icons, and Chart.js |

## Data and service boundaries

All people, firms, projects, and records are fictional examples. No email, payment, booking, or form submission service is connected. Gallery preferences stay in this browser. Photograph sources are listed in `assets/images/CREDITS.md`.

## Checks

```sh
node tests/integration.cjs
```

The integration test uses jsdom. Point to an existing install with `SITE_TEST_JSDOM=/absolute/path/to/jsdom node tests/integration.cjs` if needed.

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use.
