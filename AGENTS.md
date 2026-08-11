# AGENTS.md

## Stack & gotchas

- Express 5 + TypeScript, ESM (`"type": "module"`). Package manager is **pnpm**. No test, lint, or formatter config exists; `pnpm build` (`tsc`) is the only verification step.
- **Prisma 7 with the new `prisma-client` generator** — the client is generated into `src/generated/prisma/` (gitignored). Import from `../../generated/prisma/client` and enums from `../../generated/prisma/enums`. **Do NOT import `@prisma/client`** — it doesn't exist here.
- DB access goes through the pg driver adapter (`@prisma/adapter-pg` `PrismaPg`) in `src/app/lib/prisma.ts`; the schema datasource block has no `url` — connection comes from `process.env.DATABASE_URL`.
- `prisma.config.ts` (not `package.json`/`schema.prisma`) defines schema dir and migration path, and loads env via `import "dotenv/config"`.

## Commands

- `pnpm dev` — run dev server (tsx watch, entry `src/server.ts`)
- `pnpm generate` — **required after clone** (generated client is gitignored) and after editing any `prisma/schema/*.prisma`
- `pnpm migrate` — `prisma migrate dev`
- `pnpm build` — typecheck via `tsc`

## Schema

- Prisma schema is split across `prisma/schema/`: `schema.prisma` (generator/datasource), `user.prisma` (model), `enum.prisma` (enums). New models/enums belong in new files there; never put models in `schema.prisma`.
- Migrations live in `prisma/migrations/`. After schema changes, run `pnpm migrate`.

## Architecture

- Modular layout: `src/app/modules/<name>/` each with `<name>.route.ts`, `.controller.ts`, `.service.ts`, `.interface.ts`. Wire new routes in `src/app.ts` under `/api/v1/<resource>`.
- All five modules (`users`, `categories`, `products`, `orders`, `reviews`) are implemented, matching models `User`, `Category`, `Product`, `Order`, `OrderItem`, `Review` in `prisma/schema/`.
- Controllers respond with `{ status, message, data }` and catch errors inline (no error middleware).
- **Soft delete everywhere:** every model has `isDeleted` and all `DELETE` handlers set `isDeleted: true` (never `prisma.*.delete()`); every read/update/find filters `where: { isDeleted: false }`. Keep that invariant when touching services. Review `createReview` also restores a previously soft-deleted review (unique `[productId, userId]`).
- Schema uses `@@map`/`@map` to snake_case DB names (`users`, `is_deleted`, `created_at`, …) and `@@index` on FKs/status/isDeleted. DB table names differ from model names — don't hardcode table names.

## Auth quirks

- JWT auth middleware `src/app/middlewires/auth.ts` reads the token by string-slicing `req.headers.cookie` (`slice(12)` to strip `accessToken=`) — there is no `cookie-parser` middleware. Don't "fix" this without updating login/route coupling.
- Auth attaches `req.user` (augmented in `src/types/express/index.d.ts`) and does role-based gating (`auth(UserRole.ADMIN, ...)`).
- Requires `JWT_SECRET` in `.env`.
