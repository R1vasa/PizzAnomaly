# PizzAnomaly

Starter project for the PizzAnomaly ordering website.

## Stack

- Next.js 15 App Router and TypeScript
- Tailwind CSS
- Supabase JavaScript/SSR clients (environment configuration required)

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add approved Supabase project values when available.
3. Run `npm run dev`.

## Authentication setup

- Login and registration use Supabase Auth with email and password. Registration collects name and phone and creates a `profiles` row through a database trigger.
- In Supabase Dashboard, open **Authentication → URL Configuration** and allow the callback URL for local development: `http://localhost:3000/auth/callback`. Add the deployed site's callback URL when deploying.
- If email confirmation is enabled, a new account must confirm its email before it can add products to the cart.
- Cart and checkout pages require an authenticated session. Orders are stored with the authenticated user's ID; payment methods remain UI-only dummy choices.
