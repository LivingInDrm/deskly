# Deskly

A simple, trustworthy SaaS dashboard for small business owners to manage
**customer inquiries**, **tasks**, and **weekly performance** — with real
login, charts, and pricing plans.

Built by doing secondary development on the excellent open-source
[next-shadcn-dashboard-starter](https://github.com/Kiranism/next-shadcn-dashboard-starter)
by [Kiran](https://github.com/Kiranism) (MIT). Clerk was swapped for self-hosted
auth and a real database was added so the app runs end-to-end with no external
accounts.

## What's inside

- **Dashboard** — KPI cards (new/resolved inquiries, open count, avg resolution
  time) plus an inquiry-volume area chart and a status donut, all from live data.
- **Customer inquiries** — a searchable, filterable, paginated inbox; open an
  inquiry to set status / priority / assignee, mark it resolved, or delete it.
- **Tasks** — a drag-and-drop board (To do / In progress / Done) that persists
  card moves and ordering to the database.
- **Pricing** — a clean 3-tier pricing page with a monthly/annual toggle.
- **Auth** — email + password sign-in/sign-up, sessions, and route protection.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- [better-auth](https://better-auth.com) — self-hosted email/password auth
- [Prisma](https://prisma.io) + **SQLite** (swap to Postgres by changing the
  datasource in `prisma/schema.prisma`)
- [TanStack Query](https://tanstack.com/query) + Server Actions for data,
  [nuqs](https://nuqs.47ng.com) for URL state, [Recharts](https://recharts.org)
  for charts

## Quick start

```bash
bun install
bun run db:push      # create the SQLite database from the schema
bun run db:seed      # seed a demo owner + ~8 weeks of inquiries and tasks
bun run dev          # http://localhost:3000
```

> The `.env` file (created on first setup) holds `DATABASE_URL` and
> `BETTER_AUTH_SECRET`. No external services or accounts are required.

### Demo login

```
Email:    owner@deskly.app
Password: deskly1234
```

(Or create your own account from the sign-up page.)

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run db:push` | Sync the schema to the database |
| `bun run db:seed` | Seed demo data |
| `bun run db:reset` | Drop, recreate, and re-seed the database |
| `bun run db:studio` | Open Prisma Studio |
| `bun run lint` | Lint with oxlint |

## Project structure

```
prisma/                     # schema + seed (User/Session, Inquiry, Task)
src/
  app/
    auth/                   # sign-in / sign-up pages
    dashboard/
      overview/             # weekly-performance dashboard
      inquiries/            # inquiry inbox + detail + new
      tasks/                # kanban board
      pricing/              # pricing plans
      profile/              # account settings
    api/auth/[...all]/      # better-auth handler
  features/                 # feature modules (actions, queries, components)
  lib/                      # auth.ts, prisma.ts, get-session.ts
```

Data flows through per-feature **server actions** (Prisma, auth-gated) that act
as React Query `queryFn`s, so the same code prefetches on the server and refetches
on the client.

## Switching to Postgres

Change the datasource in `prisma/schema.prisma` to `provider = "postgresql"`,
set `DATABASE_URL` to your connection string, then run `bun run db:push`. No
application code changes are needed.
