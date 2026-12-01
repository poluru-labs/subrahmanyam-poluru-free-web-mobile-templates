# Tailwind tooling

Gallery generator and screenshot helpers for `web/tailwind`.

## Regenerate `index.html` and README screenshot blocks

```bash
cd web/tailwind/scripts
python3 update-readmes-and-index.py
```

## Capture full-page PNGs

From `web/bootstrap/scripts` (shared Playwright setup):

```bash
node capture-full-page-screenshots.mjs
```

Gallery styles: `../assets/css/index.css`.
