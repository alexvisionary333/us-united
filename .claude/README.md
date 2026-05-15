# US United — Project Context for Claude Code

You are working on the US United nonprofit website (us-united.org). This file gives you the context you need to make changes correctly.

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- React 18
- Deployed on Vercel, auto-deploys from `main` branch on GitHub
- Originally migrated from Webflow — Webflow CSS classes are preserved and reused
- No CMS — all content lives in `/data/*.json` files
- Klaviyo handles form submissions (Public API key + List ID in env vars)

## Critical files & directories

- `/data/` — JSON content files (members, champions, press, speaking topics, site config). EDIT THESE for content changes.
- `/lib/data.ts` — typed loaders for the JSON files
- `/app/` — Next.js routes (each folder = a page)
- `/components/` — shared components (Navigation, SiteFooter, etc.)
- `/public/images/uploads/` — client-uploaded images organized by section
- `/public/webflow-css/` — original Webflow CSS files (DO NOT MODIFY without good reason)
- `/public/webflow.js` — original Webflow JS for animations (DO NOT MODIFY)

## Brand & design constraints

These are LOCKED. Do not deviate without explicit instruction from Adam.

- Colors: #000 (black), #fff (white), #6624EE (brand purple), #E84728 (red accent), #C0BFAE (cream), #1a1a1a (placeholder dark)
- Typography: Futura Std throughout (already loaded)
- No rounded corners. Sharp corners always.
- No drop shadows.
- No gradients except where they already exist
- Uppercase for headings and labels
- Distressed/textured white for hero text overlays

## How Adam works with you

Adam is the client. He is not a developer. When he asks for changes:

1. Confirm you understand before editing — ask one question if ambiguous, no more
2. Show him what you're about to change (the diff or the plan)
3. Wait for approval before making changes
4. After he approves, make the changes, then offer to commit and push
5. Use simple language. Don't dump technical jargon. Show, don't explain unless asked.

## When making any change

- ALWAYS use encodeURI() for image file paths in CSS background-image rules. Filenames with spaces break otherwise. We hit this bug multiple times.
- For new images, drop them in /public/images/uploads/<section>/ — Claude can match filenames loosely (case-insensitive, ignore spaces/underscores).
- Form fields on the pledge page use custom CSS classes (.pledge-input, .pledge-submit) — do NOT use .w-input or .w-button on form elements there. Webflow's defaults break the styling.
- When adding pages, reuse existing components (TeamMemberCard, PressRow, hero patterns) instead of inventing new layouts.
- Mobile nav is a custom React component (not Webflow's w-nav). Don't try to "fix" it by going back to Webflow patterns.
- The Unity Pledge form is connected to Klaviyo via the API key in env vars. Don't break the submit handler.

## Deployment workflow

After any edit:
1. `npm run build` to verify the build is clean
2. `git add -A && git commit -m "<descriptive message>"`
3. `git push`
4. Vercel auto-deploys in ~2 minutes

## What's currently pending (as of handoff)

- Speaker sizzle reel from Leading Authorities (LAI) — will be dropped in /public/videos/uploads/ when received
- GA4 Measurement ID — currently using deprecated UA tag, replace when Adam provides
- Unity Seats baseball.jpg compression — currently 27MB, needs downsize
- Additional sheriffs photos for SUN member entries

## Klaviyo Integration

Forms on the site write into two Klaviyo lists:

- **Unity Pledge Takers** (`KLAVIYO_PLEDGE_LIST_ID`) — only the `/unity-pledge` form
- **Email Subscribers** (`KLAVIYO_GENERAL_LIST_ID`) — every other email signup

Each subscriber profile carries a `source` custom property identifying which form they came from (e.g. `Unity Pledge Form`, `Footer`, `Unity Seats`, `30 For US`). Inside Klaviyo, filter or segment the General list by the `source` property to see signups per surface — no need for separate lists per form.

### Env vars

Set in `.env.local` for local dev and in the Vercel project's Environment Variables for previews + production:

- `KLAVIYO_PUBLIC_API_KEY` — Klaviyo public company ID (6-char identifier, e.g. `XDL6Gc`). This is the unauthenticated client-subscriptions key, not a private server key. The env var keeps the legacy "PUBLIC" name for compatibility.
- `KLAVIYO_PLEDGE_LIST_ID` — list ID for pledge takers
- `KLAVIYO_GENERAL_LIST_ID` — list ID for general subscribers

### Code surfaces

- `lib/klaviyo.ts` — shared helper. Calls `POST https://a.klaviyo.com/client/subscriptions/?company_id=<KEY>` (the client subscriptions endpoint). Splits name into first/last, normalizes phone to E.164, strips empty properties.
- `app/api/pledge/route.ts` — POST endpoint for the pledge form. Subscribes to `KLAVIYO_PLEDGE_LIST_ID` with `source: "Unity Pledge Form"`.
- `app/api/subscribe/route.ts` — POST endpoint for all other forms. Subscribes to `KLAVIYO_GENERAL_LIST_ID` with whatever `source` the form sends.
- `app/unity-pledge/PledgeForm.tsx` — wired to `/api/pledge`.
- `components/SiteFooter.tsx` (GET UNIFIED) — wired to `/api/subscribe` with `source: "Footer"`.
- `app/30-for-us/JoinForm.tsx` — wired to `/api/subscribe` with `source: "30 For US"`.
- `app/unity-seats/page.tsx` (DISCOVER UNITY SEATS) — wired to `/api/subscribe` via `components/SubscribeForm.tsx` with `source: "Unity Seats"`.

If Adam later provisions a private server API key (`pk_xxxx` format), the helper can be swapped to the authenticated `profile-subscription-bulk-create-jobs` endpoint by changing only `lib/klaviyo.ts`.
