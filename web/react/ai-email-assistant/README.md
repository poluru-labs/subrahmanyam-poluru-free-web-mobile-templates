# AI Email Assistant

Draft, triage, and personalize email without losing your voice.

Modern React template with light/dark themes, SCSS modules, and an AI workspace shell.

**Brand color:** `#AA2B1D`  
**Author:** [Subrahmanyam Poluru](https://polurus.com)


## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

## Project layout

```text
src/
  app/          providers, router, shell layout
  core/         env config, API client, domain types, fixtures loader
  features/     dashboard, chat, agents, settings (route-owned UI)
  shared/       buttons, theme hook, formatting helpers
  styles/       global SCSS tokens and themes
mock-data/      JSON fixtures consumed by the API fallback layer
```

