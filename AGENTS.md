## Cursor Cloud specific instructions

This is a Next.js 16 (App Router) TypeScript frontend app with Tailwind CSS v4. No databases or external services required.

### Key commands

All commands are defined in `package.json`:

- **Dev server:** `npm run dev` (port 3000, hot-reloads on file changes)
- **Lint:** `npm run lint` (runs ESLint with next/core-web-vitals + typescript presets)
- **Build:** `npm run build` (production build via Turbopack)
- **Start:** `npm run start` (serves production build; requires `build` first)

### Notes

- No test framework is configured yet. There are no automated tests to run.
- The ESLint config uses the flat config format (`eslint.config.mjs`).
- Font loading uses `next/font/google` (Geist); requires network access on first dev server start to fetch fonts.
