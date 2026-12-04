# Pamudu-Chandeepa-Portfolio

Next.js portfolio. Content is stored in a Neon Postgres database, uploaded images
in Vercel Blob, and everything is edited at `/admin`.

## Setup on Vercel

In the Vercel project:

1. **Storage > Create Database > Neon**, and connect it to this project. Leave the
   "Create database branch" boxes unticked and the prefix empty, so the variable is
   called `DATABASE_URL`.
2. **Storage > Create Database > Blob**, with **public** access, and connect it to
   this project.
3. **Settings > Environment Variables**: add `ADMIN_PASSWORD` with a long, random
   password.
4. Deploy. The build creates the tables and copies in the content from
   `data/seed.json`. Later builds leave the database alone.

Then log in at `/admin`.

## Local development

```bash
npm install
npm run dev
```

The pages show the content from `data/seed.json`. To use `/admin` locally, copy
`.env.example` to `.env.local` and fill it in, with the connection string from the
Neon dashboard and the token from the Blob store. That edits the same database as
the live site.
