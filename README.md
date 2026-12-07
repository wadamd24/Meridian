# Meridian

The website for Meridian, a product studio that builds and launches web products for Nigerian startups and businesses in 14 days.

Built by Jarvis's agent team from the approved design in `design/approved.html`. See `DESIGN.md`.

## Running it

- `npm install`, then `npm run dev`. `npm run build` and `npm run typecheck` must pass before a change is merged.
- Environment variables (set in Vercel, never committed):
  - `DATABASE_URL`: Postgres connection string for the enquiries table.
  - `ADMIN_PASSWORD`: unlocks `/admin/enquiries`. If unset, the admin page is disabled.
- Database: apply `db/001_enquiries.sql` once. Enquiries are stored only; nothing is emailed or messaged.
