# Supabase migrations

Apply migrations in timestamp order. The initial migration creates the core
catalogue, store configuration, and order schema with RLS enabled. It does not
seed catalogue, outlet, payment, or delivery-fee values; provide approved data
through an authorized server-side/admin workflow after those decisions exist.

## Apply to the hosted project

This workspace does not have Supabase CLI or a database connection installed.
To create the tables in the hosted project now, open the Supabase Dashboard for
the project configured in `.env.local`, go to **SQL Editor → New query**, paste
the contents of `20261220010000_initial_schema.sql`, and run it. Keep this file
as the tracked migration source. Review the run result before proceeding.

For future migrations, link the repository with Supabase CLI and use
`npx supabase db push` rather than making untracked schema changes in the
dashboard.
