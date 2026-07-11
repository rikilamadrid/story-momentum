This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3007](http://localhost:3007) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

The app is deployed to [Vercel](https://vercel.com), backed by a [Prisma Postgres](https://www.prisma.io/postgres) database.

### Required environment variables

Set these in the Vercel project's Environment Variables settings (Production
scope). Do not commit real values — see `.env.example` for the documented
shape of each.

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Postgres connection string from the Prisma Postgres database (Prisma Console > your database > Connect). |
| `SESSION_SECRET` | Signs session cookies (jose). Generate with `openssl rand -base64 32`. Required for signup/login — without it, `createSession()` throws and auth requests fail. |
| `API_KEY_ENCRYPTION_SECRET` | AES-256-GCM key used to encrypt each user's stored Anthropic API key at rest. Generate with `openssl rand -base64 32`. |

`ANTHROPIC_API_KEY` is no longer used at request time — every user supplies
their own Anthropic API key via Settings (see `context/features/v2-06-auth-byo-api-key.md`).
You don't need to set it in Vercel.

### First-time setup

1. Create a Prisma Postgres database (via [Prisma Console](https://console.prisma.io) or `npx prisma init --db`) and copy its connection string.
2. Import this repo into a new Vercel project (vercel.com > Add New > Project > select this GitHub repo).
3. In the Vercel project's Environment Variables, add `DATABASE_URL`, `SESSION_SECRET`, and `API_KEY_ENCRYPTION_SECRET` for the Production environment.
4. `npm install` runs a `postinstall` hook (`prisma generate`) automatically on every Vercel build, so the Prisma client is always regenerated from the committed schema — nothing under `src/generated/` is relied on as a build artifact.
5. Apply the schema to the production database once, before the first deploy serves traffic:

   ```bash
   DATABASE_URL="<production connection string>" npx prisma migrate deploy
   ```

   Run this from your local machine (or Vercel's deploy step) pointed at the production `DATABASE_URL`. `prisma migrate deploy` only applies pending migrations from `prisma/migrations/` — it does not generate new ones and is safe to re-run.
6. Deploy (Vercel deploys automatically on push to the connected branch, or run `vercel --prod` from the CLI).

### Redeploying after schema changes

Whenever `prisma/schema.prisma` changes and a new migration is added under `prisma/migrations/`, run `npx prisma migrate deploy` against the production `DATABASE_URL` before or as part of the deploy that ships the code depending on it.
