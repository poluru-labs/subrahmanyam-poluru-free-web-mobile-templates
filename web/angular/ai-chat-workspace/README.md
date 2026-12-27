# Threadline — Chat workspace

Fictional Angular board with three sample threads, three sample inbox rows, and three sample settings. Brand color **#2563EB**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-chat-workspace
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                                        |
| ----------- | -------------------------------------------------------------------- |
| `/`         | Three sample threads, inbox filters, and counts that match the lists |
| `/threads`  | The three sample thread rows                                         |
| `/inbox`    | Three sample inbox rows                                              |
| `/settings` | Three sample workspace settings                                      |

Keep a thread note stays on this page. Nothing is sent.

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
src/app/pages/overview/        sample counts and inbox filter
src/app/pages/threads/         three sample threads
src/app/pages/inbox/           three sample inbox rows
src/app/pages/settings/        three sample settings
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Threads, inbox rows, and settings are fictional samples.
