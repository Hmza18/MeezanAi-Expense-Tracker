# Meezan (ميزان)

AI expense accountant tracker for Bahrain users (BHD + fils).

## Setup

1. Copy `.env.local.example` to `.env.local` and set real values. For `npm run build` to succeed without real Supabase keys, `.env.production` contains placeholders (override in your host for production).
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your Supabase project
   - `OPENAI_API_KEY` (or `GROQ_API_KEY` for Groq; optionally set `OPENAI_BASE_URL` and `OPENAI_MODEL`)

2. In Supabase Dashboard → SQL Editor, run the migration:
   - `supabase/migrations/001_initial.sql`

3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000 — sign up/log in, then use **Add transaction** to enter text like "Spent 0.600 on breakfast" or "Earned 3 BHD from run".

## Tech

- Next.js 15 (App Router), Tailwind, shadcn-style UI
- Supabase (auth + Postgres)
- OpenAI or Groq for parsing transaction text into structured data (BHD, category, date, etc.)
