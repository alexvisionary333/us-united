# US United — Project Context for Claude Code

You are working on the US United nonprofit website (us-united.org). This file gives you the context you need to make changes correctly.

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- React 19
- Deployed on Vercel. `main` = the live site (production deploys automatically). Every other branch gets a Vercel preview URL.
- Originally migrated from Webflow — Webflow CSS classes are preserved and reused
- No CMS — all content lives in `/data/*.json` files
- Klaviyo handles form submissions server-side (private API key + list IDs in Vercel env vars — see Klaviyo section)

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

Adam is the client. He is not a developer. He usually works with you in Claude Code in the cloud (claude.ai/code, or the Code tab in the Claude desktop or mobile app) — not in a terminal, and he has no copy of the repo on his computer. When he asks for changes:

1. Confirm you understand before editing — ask one question if ambiguous, no more
2. Show him what you're about to change (the diff or the plan)
3. Wait for approval before making changes
4. After he approves, make the changes and follow the Publishing workflow below
5. Use simple language. Don't dump technical jargon. Show, don't explain unless asked.

## When making any change

- ALWAYS use encodeURI() for image file paths in CSS background-image rules. Filenames with spaces break otherwise. We hit this bug multiple times.
- For new images, drop them in /public/images/uploads/<section>/ — Claude can match filenames loosely (case-insensitive, ignore spaces/underscores).
- Form fields on the pledge page use custom CSS classes (.pledge-input, .pledge-submit) — do NOT use .w-input or .w-button on form elements there. Webflow's defaults break the styling.
- When adding pages, reuse existing components (TeamMemberCard, PressRow, hero patterns) instead of inventing new layouts.
- Mobile nav is a custom React component (not Webflow's w-nav). Don't try to "fix" it by going back to Webflow patterns.
- The Unity Pledge form is connected to Klaviyo via the API key in env vars. Don't break the submit handler.

## Publishing workflow (branch → preview → merge)

NEVER commit or push directly to `main`, and never merge a pull request yourself unless Adam explicitly asks you to in the current conversation. `main` is the live site — anything that lands there is public in ~2 minutes.

After Adam approves a change:

1. Run `npm install` if `node_modules` is missing, then `npm run build`. If the build fails, fix it before going further — never push a broken build.
2. Commit with a short plain-English message (e.g. "Update 30 For US date to Jan 14") and push to your working branch:
   - Cloud session: the `claude/...` branch the session created.
   - Local session: create a branch first — `git checkout -b update/<short-description>`.
3. Then tell Adam, in plain language:
   - "Click **Create PR** in the Changes panel next to our chat." (Local session: open it for him with `gh pr create`.)
   - "In about 2 minutes, Vercel posts a **Preview** link on the pull request on GitHub. Open it and check the change."
   - "If it looks right, click **Merge pull request** on GitHub. The live site updates about 2 minutes later."
   - "If something's off, tell me what to fix — I'll update the same branch and the preview refreshes."

## Adding photos and videos

A cloud session can't reach files on Adam's computer, so new images and videos go into the repo first:

1. Adam opens the repo on github.com and goes to the right folder — `public/images/uploads/<section>/` for images, `public/videos/uploads/` for videos.
2. **Add file → Upload files**, drag the files in, and click **Commit changes** (committing straight to `main` is fine here — a file that no page uses yet doesn't change the live site).
3. Browser uploads are capped at 25 MB per file. Larger files need compressing first (or ask the agency).
4. Then he asks you to wire the file into the page. If he uploaded it after this session started, fetch it first: `git fetch origin main && git merge origin/main`.

Filenames don't need to be exact when Adam refers to them — match loosely (case-insensitive, ignore spaces/underscores).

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

- `KLAVIYO_PUBLIC_API_KEY` — despite the name, this holds Klaviyo's **private** API key (`pk_...`). It is used server-side only. Never expose it in client components, never log it, and never commit it. The env var keeps the legacy "PUBLIC" name for compatibility.
- `KLAVIYO_PLEDGE_LIST_ID` — list ID for pledge takers
- `KLAVIYO_GENERAL_LIST_ID` — list ID for general subscribers

### Code surfaces

- `lib/klaviyo.ts` — shared server-side helper (API revision `2024-10-15`). Two calls, both authenticated with the private key: (1) `POST /api/profiles/` to create or update the profile with name, phone and custom properties (on a 409 conflict it PATCHes the existing profile), then (2) `POST /api/profile-subscription-bulk-create-jobs/` to subscribe the email to the list. Splits name into first/last, normalizes phone to E.164, strips empty properties.
- `app/api/pledge/route.ts` — POST endpoint for the pledge form. Subscribes to `KLAVIYO_PLEDGE_LIST_ID` with `source: "Unity Pledge Form"`.
- `app/api/subscribe/route.ts` — POST endpoint for all other forms. Subscribes to `KLAVIYO_GENERAL_LIST_ID` with whatever `source` the form sends.
- `app/unity-pledge/PledgeForm.tsx` — wired to `/api/pledge`.
- `components/SiteFooter.tsx` (GET UNIFIED) — wired to `/api/subscribe` with `source: "Footer"`.
- `app/30-for-us/JoinForm.tsx` — wired to `/api/subscribe` with `source: "30 For US"`.
- `app/unity-seats/page.tsx` (DISCOVER UNITY SEATS) — wired to `/api/subscribe` via `components/SubscribeForm.tsx` with `source: "Unity Seats"`.