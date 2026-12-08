# Church Youth Congress — Mobile Rebuild

Mobile-first rebuild starter using Next.js, TypeScript, Lucide icons and the existing Neon PostgreSQL schema.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local`
3. Set `DATABASE_URL` to the existing Neon database connection string.
4. Set `SESSION_SECRET` to a random secret at least 32 characters.
5. `npm run dev`
6. Open http://localhost:3000

## Existing schema compatibility
Uses the existing `public.users` roles `main_admin` and `church_coordinator`, and the existing church/event/participant/attendance/announcement tables. Extension registration creates pending `churches` and `users` rows. Main admin approval activates both records.

## Important
This is a mobile-first rebuild foundation. Dashboard stats, login, extension registration and church approval are wired to the database. Other navigation entries are currently placeholders and must be implemented before production use. Do not deploy as a finished replacement until all modules are implemented and tested.

Never commit `.env.local`.
