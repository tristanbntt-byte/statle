# Deployment notes

## Hosting
Deploy the Next.js application to Vercel after the app scaffold and build scripts exist. Connect the GitHub repository, select the production branch (`main`), and configure environment variables in Vercel.

## Before first production deploy
- Confirm `npm run build` succeeds locally and in CI.
- Configure production Supabase project, schema and row-level security.
- Configure Stripe products/prices and verify webhook signatures.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain.
- Add privacy policy, terms, cookie/consent handling where required and contact details.
- Verify timezone and daily reset rules; use a single canonical timezone (recommend UTC).
- Test mobile layout, keyboard access, reduced motion and audio mute.
- Add error monitoring, backups and rate limits.

## Security
Never expose the Supabase service role key or Stripe secret key in client code. Validate all scoring and subscription state server-side. Do not trust client-submitted points or Pro flags.
