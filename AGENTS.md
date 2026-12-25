<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Bechedaw frontend

Next.js 16 App Router app (`src/app`, no `src/pages`) that talks to the Express API in `../bechedaw_server`. Both apps must run; see `../AGENTS.md` for cross-app wiring, env vars, and API rules.

## Commands

- Package manager is npm (`package-lock.json` is present; ignore the alternative package managers listed in `README.md`).
- `npm run dev` — Next.js dev server on http://localhost:3000 (requires `../bechedaw_server` for data).
- `npm run lint` — ESLint 10 flat config in `eslint.config.mjs` (`eslint-config-next` core-web-vitals + TypeScript).
- `npx tsc --noEmit` — typecheck (no dedicated script).
- `npm run build` / `npm run start`.
- No test runner or tests are configured.
- `next dev` / `next build` can rewrite the two `<!-- BEGIN:nextjs-... -->` blocks above; leave them in place and commit any changes instead of reverting.

## Structure and data flow

- Route groups: `(main)` (homepage, `/listing`, `/listing/[list]`, `/my_profile`, `/payment/*`; layout adds `SiteHeader`, `SiteFooter`, `AIShoppingAssistant`), `(auth)` (`/login`, `/signup`; self-contained client pages), `(dashboard)` (`/buyer/dashboard`, `/seller/dashboard`, `/admin/dashboard`; `/dashboard` redirects to the signed-in role's dashboard). Homepage sections are in `src/components/home/`; shared UI in `src/components/`; design assets in `public/images/`.
- Mutations are colocated `"use server"` `actions.ts` files: validate input, call the Express API with `serverApiFetch` (`src/lib/token.ts`, attaches the Better Auth JWT), then `revalidatePath`. Server components fetch with `serverApiFetch` + `{ cache: "no-store" }`. Client components call server actions or the local route handlers (`/api/auth/[...all]` for Better Auth, `/api/chat` proxying to Express `/chat/ai`, `/api/upload` uploading to ImgBB via `IMG_API`).
- Role/ownership checks live here, not in the Express API: each role layout calls `requireDashboardRole` (`src/lib/dashboard-auth.ts`), and mutation actions re-check role/ownership/state transitions. Actions are imported directly from client components across route groups (e.g. admin listing verification calls `moderateListing` from seller listing actions).
- `src/proxy.ts` is the Next 16 proxy (middleware): every matched page requires a session cookie except public paths (`PUBLIC_PATHS` plus `/listing/[list]`, matched by `isPublicPath`), and POSTs to `/payment/success|fail|cancel` are rewritten to GET 303 redirects preserving query params. Add new public pages to `isPublicPath`; `/my_profile`, dashboards, and `/payment/*` are not public at this layer.
- Better Auth config is `src/lib/auth.ts` (MongoDB adapter on DB `bechedaw`, Google + email/password, `jwt()` plugin; extra user fields `role` default `buyer`, `isApprovedseller` default `pending`, `termsAccepted`). Browser client is `src/lib/auth-client.ts`. Type shapes for API resources live in `src/lib/*.ts` and are duplicated in `../bechedaw_server/src/modules/*/*.model.ts`; keep both in sync.
- Listing/order rules: new listings start `PENDING` and creating one requires an `approved` seller; only admin actions set `ACTIVE`/`REJECTED`; listing edit/delete is owner-only. Orders start `PENDING`; buyer can cancel only `PENDING`; seller transitions `PENDING→CONFIRMED|CANCELLED`, `CONFIRMED→PROCESSING`, `PROCESSING→SHIPPED`, `SHIPPED→DELIVERED`, `DELIVERED→RETURNED`; stock decrements on `CONFIRMED` and restores on `RETURNED`.
- Card payments: `initiateCardPayment` (`src/app/(main)/payment/actions.ts`) starts SSLCommerz for a `PENDING`/`CARD` order via API `/payment/init`; result pages `/payment/success|fail|cancel` look up the payment by `tran_id`.

## Stack and conventions

- Next.js `16.5.3`, React `19.3.1`, App Router in `src/app`, path alias `@/*` -> `src/*` (`tsconfig.json`), TypeScript `strict`.
- Pages receive `params`/`searchParams` as promises (await them; `generateMetadata` does too, see `src/app/(main)/listing/[list]/page.tsx`).
- Tailwind CSS v4 is wired through Turbopack in `next.config.ts` using `@tailwindcss/turbopack`, not PostCSS. `src/app/globals.css` uses `@import "tailwindcss"` and `@theme inline`; design tokens/utility names (`light-*`, `font-*`, `text-label-*`, etc.) are defined there—reuse them rather than raw colors.
- React Compiler is enabled (`reactCompiler: true` in `next.config.ts`). Remote images are restricted to `i.ibb.co` (ImgBB uploads); use `next/image` with `unoptimized` for arbitrary remote avatars. Icons use `react-icons`.
- Generated route prop types such as `LayoutProps<"/">` come from `.next/types`; regenerate with `next dev`/`next build` if they are missing.
- Version-matched Next.js docs are bundled at `node_modules/next/dist/docs/` (`index.md`; App Router guide under `app/`). Read these before relying on pre-16 API conventions.
