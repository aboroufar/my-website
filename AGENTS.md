<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project: Storefront (e-commerce)

Stack: Next.js (App Router, TypeScript) + Tailwind, hosted on Vercel.
Planned additions: Supabase (Postgres + Auth + Storage), Stripe (Checkout + webhooks),
Resend (transactional email). See `/docs/architecture.md` (to be added) for the full plan.

Conventions:
- `src/app` — routes only. Keep pages thin; push logic into `src/lib`.
- `src/components` — shared UI components (create as needed).
- `src/lib` — data access, Stripe/Supabase clients, validation schemas.
- Use Zod for all external input validation (forms, webhooks, API routes).
- No secrets in code — use environment variables (`.env.local`, never committed).

Don't touch without re-testing:
- Stripe webhook signature verification logic (once added).
- Cart price calculation logic (once added) — covered by tests before it's trusted.

