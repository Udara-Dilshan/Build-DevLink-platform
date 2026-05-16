# DevLink

DevLink is a modern full-stack developer social platform built with Next.js 16 App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Neon, and Server Actions.

It is intentionally small enough for beginners to understand, but structured like a real portfolio project.

## What You Will Build

- A dark, responsive home page with a hero, navbar, CTAs, and featured developers.
- A developer directory at `/developers`.
- Search with `/developers?search=react`.
- Dynamic profile pages at `/profile/[username]`.
- A profile creation form at `/create-profile`.
- Prisma models, Neon PostgreSQL connection, seed data, and reusable UI components.

## 1. Install Dependencies

```bash
npm install
```

Why this matters: `package.json` lists every package the app needs. `npm install` downloads Next.js, React, Prisma, Tailwind, and helper libraries into `node_modules`.

Common mistake: running `npm run dev` before installing dependencies.

## 2. Create a Neon Database

1. Go to Neon and create a PostgreSQL project.
2. Copy the pooled connection string.
3. Create a `.env` file in the project root.
4. Paste both Neon connection strings into `.env`.

PowerShell shortcut:

```powershell
Copy-Item .env.example .env
notepad .env
```

Replace the placeholder values with your real Neon connection strings:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler.REGION.aws.neon.tech/DB_NAME?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST.REGION.aws.neon.tech/DB_NAME?sslmode=require"
```

The value after each `=` must begin directly with `postgresql://` or `postgres://`.

Use Neon connection details like this:

- `DATABASE_URL`: pooled connection string. The host usually contains `-pooler`.
- `DIRECT_URL`: direct connection string. The host usually does not contain `-pooler`.

Why this matters: the app can use the pooled connection at runtime, but Prisma schema commands such as `db push` should use the direct database connection.

Good:

```env
DATABASE_URL="postgresql://neondb_owner:password@ep-example-pooler.region.aws.neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://neondb_owner:password@ep-example.region.aws.neon.tech/neondb?sslmode=require"
```

Not good:

```env
DATABASE_URL="DATABASE_URL=postgresql://..."
DATABASE_URL="psql postgresql://..."
DATABASE_URL="your-neon-url-here"
DIRECT_URL="postgresql://...-pooler..."
```

Why this matters: Prisma reads `DATABASE_URL` from `.env` and uses it to connect to Neon.

Common mistakes:

- Running `npm run db:push` before creating `.env`.
- Leaving the placeholder `USER:PASSWORD` text instead of the real Neon values.
- Copying a full terminal command from Neon instead of only the URL.
- Using the pooled `-pooler` host for `DIRECT_URL`.
- Forgetting `?sslmode=require`. Neon requires SSL connections.

## 3. Understand the Prisma Model

File: `prisma/schema.prisma`

```prisma
model User {
  id        String   @id @default(cuid())
  name      String
  username  String   @unique
  email     String   @unique
  bio       String
  skills    String[]
  createdAt DateTime @default(now())

  @@index([name])
  @@index([username])
}
```

What this does: the `User` model becomes a PostgreSQL table. Each profile has a unique username and email. Skills are stored as a PostgreSQL string array.

Why this is used: Prisma gives you typed database queries in TypeScript, which makes mistakes easier to catch.

Common mistake: changing the Prisma schema but not pushing it to the database.

## 4. Push the Schema to Neon

```bash
npm run db:push
```

This creates the `User` table in your Neon database.

Then generate Prisma Client:

```bash
npm run db:generate
```

Why this matters: Prisma Client is the TypeScript database client used by the app.

## 5. Seed the Database

```bash
npm run db:seed
```

This adds:

- John Doe
- Sarah Wilson
- Alex Kumar

The seed file uses `upsert`, so it is safe to run more than once.

## 6. Run the App

```bash
npm run dev
```

Open the local URL printed in your terminal, usually:

```bash
http://localhost:3000
```

## Folder Structure

```text
app/
  create-profile/
    actions.ts
    page.tsx
  developers/
    page.tsx
  profile/
    [username]/
      not-found.tsx
      page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  developer-card.tsx
  navbar.tsx
  profile-form.tsx
  search-bar.tsx
  skill-badge.tsx
lib/
  format.ts
  prisma.ts
  users.ts
prisma/
  schema.prisma
  seed.ts
```

## Key Beginner Concepts

### App Router

The `app/` folder controls routing. For example, `app/developers/page.tsx` becomes `/developers`.

### Server Components

Most pages are async server components. They fetch data directly on the server before HTML is sent to the browser.

### Server Actions

`app/create-profile/actions.ts` contains `createProfileAction`. The form calls this function on the server, saves to PostgreSQL, then redirects to the new profile.

### Dynamic Routes

`app/profile/[username]/page.tsx` reads the username from the URL and fetches the matching user.

### Search Params

`/developers?search=react` passes `search` into the developers page. The app searches name, username, and skills.

### Prisma Client Singleton

`lib/prisma.ts` prevents too many Prisma Client instances during local development. This is a common Next.js best practice.

## Search Implementation Note

Prisma supports case-insensitive `contains` queries for normal text fields. PostgreSQL string arrays do not support the same case-insensitive partial matching through Prisma's standard array filter API, so `lib/users.ts` uses a safe parameterized raw SQL query for skill search.

This keeps searches like `react`, `React`, and `rea` working across both text fields and skills.

## Deployment

1. Push this project to GitHub.
2. Import it into Vercel.
3. Add `DATABASE_URL` in Vercel Project Settings.
4. Deploy.
5. Run the Prisma command against Neon from your local machine when you change the schema:

```bash
npm run db:push
```

For production teams, use Prisma migrations instead of `db push`:

```bash
npx prisma migrate dev --name init
```

Common mistake: deploying without adding `DATABASE_URL` to Vercel environment variables.

## Useful Commands

```bash
npm install
npm run db:push
npm run db:generate
npm run db:seed
npm run dev
npm run typecheck
npm run studio
```
