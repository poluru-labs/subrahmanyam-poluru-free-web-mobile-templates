# Pixelflow — Image generation gallery

Fictional Angular board with three sample assets, three sample collections, and three sample usage rows. Brand color **#0891B2**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-image-generation-gallery
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path           | What it shows                                                    |
| -------------- | ---------------------------------------------------------------- |
| `/`            | Three sample assets, status filters, and counts that match lists |
| `/gallery`     | The three sample asset rows                                      |
| `/collections` | Three sample collection rows                                     |
| `/usage`       | Three sample usage rows                                          |

Keep a gallery note stays on this page. Nothing is published.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm start`     | Dev server           |
| `npm run build` | Production SSR build |
| `npm test`      | Unit tests           |
| `npm run lint`  | ESLint               |

## Files

```text
src/app/app.ts                 shell, nav, local note
src/app/pages/overview/        sample counts and asset filter
src/app/pages/gallery/         three sample assets
src/app/pages/collections/     three sample collections
src/app/pages/usage/           three sample usage rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Assets, collections, and usage rows are fictional samples.
