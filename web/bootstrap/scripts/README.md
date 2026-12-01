# Bootstrap tooling

Full-page screenshot capture and gallery maintenance for `web/bootstrap`.

## Capture screenshots

```bash
cd web/bootstrap/scripts
npm install
npx playwright install chromium
node capture-bootstrap-full-page-screenshots.mjs
```

Optional: `--port=8765` `--only=hotel-booking`

## Refresh README previews and `index.html`

```bash
python3 update-readmes-and-index.py
```

## Tailwind captures

Tailwind templates use the sibling script `capture-full-page-screenshots.mjs` in this folder (serves `web/tailwind`, port **8774**).
