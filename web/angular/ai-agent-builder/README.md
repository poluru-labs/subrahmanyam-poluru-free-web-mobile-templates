# Flowagent — Agent builder

Fictional Angular board with four sample agents, four sample tools, three sample runs, and three sample deployment rows. Brand color **#059669**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-agent-builder
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path           | What it shows                                                    |
| -------------- | ---------------------------------------------------------------- |
| `/`            | Four sample agents, run filters, and counts that match the lists |
| `/agents`      | The four sample agent rows                                       |
| `/tools`       | The four sample tools                                            |
| `/deployments` | Three sample deployment rows                                     |

Keep a run CSV saves the three sample runs on this device. Nothing is sent.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm start`     | Dev server           |
| `npm run build` | Production SSR build |
| `npm test`      | Unit tests           |
| `npm run lint`  | ESLint               |

## Files

```text
src/app/app.ts                 shell, nav, local CSV
src/app/pages/overview/        sample counts and run filter
src/app/pages/agents/          four sample agents
src/app/pages/tools/           four sample tools
src/app/pages/deployments/     three sample deployments
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Agents, tools, runs, and deployments are fictional samples.
