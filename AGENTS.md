<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Bechedaw

Homepage lives in `src/app/(main)/page.tsx`; the `(main)` layout wraps pages with the global `SiteHeader` and `SiteFooter`. Auth pages live in `src/app/(auth)/login/page.tsx` and `src/app/(auth)/signup/page.tsx` (self-contained client pages) using the separate `(auth)` layout. Role dashboards live under `src/app/(dashboard)/` — `/buyer/dashboard`, `/seller/dashboard`, and `/admin/dashboard` each have their own layout and role guard (`src/lib/dashboard-auth.ts`); `/dashboard` redirects to the signed-in user's role dashboard. Add future header/footer pages under `src/app/(main)/`. Homepage is ported from the static design in `../code.html`; interactive client pieces are in `src/components/` (`SiteHeader`, `WishlistButton`, `SignOutButton`) and design assets in `public/images/`. Icons use `react-icons` across components and pages.

## Commands

- Package manager is npm (`package-lock.json` is present; ignore the alternative package managers listed in `README.md`).
- `npm run dev` — Next.js dev server on http://localhost:3000
- `npm run build` / `npm run start`
- `npm run lint` — ESLint 10 flat config in `eslint.config.mjs` (`eslint-config-next` core-web-vitals + TypeScript)
- `npx tsc --noEmit` — typecheck (no dedicated script)
- No test runner or tests are configured.
- `next dev` / `next build` can rewrite the two `<!-- BEGIN:nextjs-... -->` blocks above; leave them in place and commit any changes instead of reverting.

## Stack and conventions

- Next.js `16.5.3`, React `19.3.1`, App Router in `src/app` (no `src/pages`).
- Path alias `@/*` maps to `src/*` (`tsconfig.json`); TypeScript `strict` is on.
- Tailwind CSS v4 is wired through Turbopack in `next.config.ts` using the `@tailwindcss/turbopack` CSS loader, not PostCSS. `src/app/globals.css` uses `@import "tailwindcss"` and `@theme inline`; colors/fonts are CSS variables defined there.
- React Compiler is enabled (`reactCompiler: true` in `next.config.ts`).
- Generated route prop types such as `LayoutProps<"/">` come from `.next/types`; regenerate with `next dev`/`next build` if they are missing.
- Version-matched Next.js docs are bundled at `node_modules/next/dist/docs/` (`index.md`; App Router guide under `app/`). Read these before relying on pre-16 API conventions.
