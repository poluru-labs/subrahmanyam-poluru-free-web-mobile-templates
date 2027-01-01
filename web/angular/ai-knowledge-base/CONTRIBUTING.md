# Contributing

This folder is the Handbook sample knowledge board. Keep the three articles, three category rows, and three search terms aligned when you change a list.

## Before you open a pull request

From a clean install:

```bash
npm ci
npm run format:check
npm run lint
npm test -- --watch=false
npm run build
```

## Project conventions

- Standalone components, `OnPush` change detection, and lazy-loaded routes.
- SCSS for component styles.
- Public configuration goes in `src/environments`. Do not commit secrets.
- Counts on the overview should match the lists on Articles, Categories, and Analytics.
