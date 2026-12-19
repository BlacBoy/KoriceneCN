# Koricene Creator Network (koricenecn.com)

Koricene is a TikTok creator network. We support creators who go LIVE on TikTok by elevating their content, helping manage their accounts and building their brand, with a clear plan for growth. Growth is never guaranteed, but the plan is.

## Stack
Next.js (App Router), React 19, TypeScript, Tailwind CSS. Deployed on Vercel.

## Editing content
- Copy, links, services, FAQ and creator profiles all live in `lib/site.ts`.
- Add a creator: add an entry to `creators`, put their photo at `public/creators/<slug>.jpg` (3:4, about 750x1000) and a share image at `public/og/<slug>.png` (1200x630).
- Remove a creator: delete their entry, delete both images, then ask Google to remove the old URL in Search Console.
- Company details (optional): fill in `site.legal` to show them in the footer and privacy policy.

## Application emails
Applications are emailed through Resend. Set these environment variables in Vercel (see `.env.example`):
`CONTACT_TO_EMAIL`, `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (on a domain verified in Resend).

## Commands
`npm run dev`, `npm run build`, `npm run lint` (type check).
