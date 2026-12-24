# AVGOVA LMS — Project Notes

## Repos & Remotes

- **Primary repo: `Avogova/llm`** (remote name: `avogova`) — the repo the user works on going forward. Render `llm` service + GitHub Pages deploy from here.
- **Legacy mirror: `Sreddy08840/learning-mangment-system`** (remote name: `origin`) — same commits are pushed to both. Keep mirroring unless the user says otherwise.

## Architecture

- pnpm monorepo: `apps/web` (Next.js 15, static export for GitHub Pages), `apps/api` (Express + Prisma + Postgres), `packages/shared`.
- Frontend demo LMS is fully client-side (`apps/web/lib/demo/*`, localStorage) — works on GitHub Pages with no backend.
- API-dependent pages (register, admin, mentor, student portals) need `NEXT_PUBLIC_API_URL` pointing at the Render API.

## Deployment

- **GitHub Pages**: push to `main` → `.github/workflows/pages.yml` builds `apps/web` static export → deploys via `actions/deploy-pages`. Base path = repo name (e.g. `/llm` on Avogova, `/learning-mangment-system` on Sreddy08840).
- **Render API** (`llm` service, https://llm-wojw.onrender.com): build = `npx pnpm@10.17.1 install --frozen-lockfile && npx pnpm@10.17.1 --filter @avigenx/shared build && npx pnpm@10.17.1 prisma:generate && npx pnpm@10.17.1 --filter @avigenx/api build && npx pnpm@10.17.1 prisma:migrate:deploy` (generate MUST run before the api build — the API typechecks against the generated client); start = `node apps/api/dist/server.js`. Do NOT use `pnpm dev` (spawns 4 dev servers → OOM on 512Mi) and do NOT `npm i -g pnpm` (Render fs is read-only → use `npx pnpm@10.17.1`).
- Render env vars needed: `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `API_URL`, `WEB_URL`, `CORS_ORIGINS`, optionally `GOOGLE_FORM_WEBHOOK_SECRET`, email (`RESEND_API_KEY` or `SMTP_*`), storage (`STORAGE_PROVIDER=r2`), payments (`RAZORPAY_*`).

## Verification

- Typecheck: `pnpm typecheck` (or `npx tsc --noEmit` in `apps/web`)
- Web build: `cd apps/web && npm run build` (static export to `out/`)
- API build: `pnpm --filter @avigenx/api build`

## Demo LMS

- Login: `/login` → per-course credentials in `apps/web/lib/demo/demoCredentials.ts` (not displayed publicly).
- Course data + YouTube video URLs: `apps/web/lib/demo/demoCourses.ts`.
- Video player supports YouTube watch/youtu.be/shorts URLs and playlist URLs.
