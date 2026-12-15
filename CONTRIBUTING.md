---
noteId: "69149d80f8af11f1b98f5bcf27d65853"
tags: []

---

# Contributing

This is a personal portfolio, but fixes and suggestions are welcome.

## Before opening a PR

1. Fork and branch from `web-dev`.
2. Run the checks — they must pass:

   ```bash
   npm run check   # types + content-schema validation
   npm run build   # full static build
   ```

3. Keep PRs focused — one change per PR.

## Conventions

- **Content lives in data, not code.** Project copy goes in
  `src/data/projects/*.yaml` (EN) and `src/data/ar/projects/*.yaml` (AR);
  UI strings go in `src/i18n/*.json`. Don't hardcode copy in components.
- **Every change is bilingual.** If you touch content or UI copy, update
  both locales.
- **Schema first.** New data fields start in `src/content.config.ts`.
- Follow the existing code style (see `.editorconfig`); don't add comments
  unless they explain non-obvious decisions.
