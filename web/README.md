# Web templates

Five stacks under this folder — **240** free templates by [Subrahmanyam Poluru](https://polurus.com).

| Stack | Templates | Gallery / entry |
| --- | ---: | --- |
| [bootstrap/](bootstrap/) | 50 | [index.html](bootstrap/index.html) |
| [tailwind/](tailwind/) | 49 | [index.html](tailwind/index.html) |
| [react/](react/) | 41 | per-folder `package.json` |
| [vue/](vue/) | 50 | per-folder `package.json` |
| [angular/](angular/) | 50 | per-folder `package.json` |

## Static HTML (Bootstrap & Tailwind)

```bash
cd web/bootstrap   # or web/tailwind
python3 -m http.server 8773
# Bootstrap gallery: http://localhost:8773/index.html
# Tailwind gallery:   http://localhost:8773/index.html  (from web/tailwind)
```

## Framework apps (React, Vue, Angular)

```bash
cd web/react/ai-course-creator   # example
npm install && npm run dev
```

## Screenshots

- **Bootstrap:** `web/bootstrap/scripts/capture-bootstrap-full-page-screenshots.mjs`
- **Tailwind:** `web/bootstrap/scripts/capture-full-page-screenshots.mjs` (targets `web/tailwind`)

See each stack README for the full template list.
