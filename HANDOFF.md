# Welcome to Your Website, Adam

This document walks you through how to maintain and update us-united.org yourself using Claude Code. We'll go through this together on the onboarding call. Keep this doc handy as a reference.

## What you have

- A live website at us-united.org hosted on Vercel
- A GitHub repository (where the website code lives)
- Auto-deployment: any change you commit auto-publishes to the live site in about 2 minutes
- Claude Code: an AI assistant that edits the code for you when you tell it what you want in plain English
- A `.claude/` folder in the repo — instructions Claude Code reads to understand your site

## What we set up on the onboarding call

We'll work through these together, top to bottom. Each takes a few minutes.

### 1. Install Claude Code on your computer
- Open Terminal (Mac) or Command Prompt (Windows)
- Run: `npm install -g @anthropic-ai/claude-code`
- Sign in with your Anthropic account
- Verify it works: type `claude` in Terminal — it should start

### 2. Get access to the GitHub repository
- Send us your GitHub username
- We'll add you as a collaborator
- Clone the repo to your computer:
  - `git clone <repo-url>`
  - `cd us-united`
  - `npm install`
  - `npm run dev` — this runs the site on your computer at http://localhost:3000

### 3. Get access to Vercel
- We'll add you as a collaborator on the Vercel project
- Confirm you can see the deployments dashboard
- Test: any code commit pushed to GitHub triggers a Vercel deploy automatically

### 4. Klaviyo is connected
Forms are connected to two Klaviyo lists: **"Unity Pledge Takers"** (pledge form only) and **"Email Subscribers"** (everything else). Each subscriber has a `source` property showing which form they came from, so you can filter or segment inside Klaviyo without needing separate lists per form.

On the call we'll send a test pledge and a test footer signup so you can see them land in the right lists.

### 5. Make your first edit — update the 30 For US date
You'll do this one yourself on the call. Don't worry, it's easy.

- Open your code editor in the us-united folder
- In Terminal, in that same folder, type `claude`
- Tell Claude Code:
  > "Update the 30 For US date in data/site-config.json to June 4, 2026. Verify the new date renders everywhere it appears on the site."
- Claude Code will show you what it wants to change. Approve it.
- Then tell Claude Code:
  > "Commit and push these changes."
- Wait ~2 minutes. Refresh us-united.org. The new date is live.

That's the whole workflow for everything from here on out.

## How to make any future edit

The pattern never changes:

1. Open the project folder in Terminal
2. Type `claude` to start Claude Code
3. Tell it what you want changed in plain English
4. Review what it proposes
5. Approve it
6. Tell it to commit and push
7. Wait ~2 minutes — your change is live

## Common edits — ready-made prompts

Pre-written prompts for common tasks are saved in `.claude/prompts/` inside the repo. Examples:

- Update event dates → `.claude/prompts/update-dates.md`
- Add a press article → `.claude/prompts/add-press-article.md`
- Add a SUN member → `.claude/prompts/add-sun-member.md`
- Add or update team member photos → `.claude/prompts/wire-photos.md`
- Replace a video → `.claude/prompts/replace-video.md`
- Update homepage hero → `.claude/prompts/update-homepage.md`

Open the file, copy the prompt, paste it into Claude Code, fill in the specifics. Done.

## What still needs to happen after the call

These items are pending external deliverables. When you get them, ping us or use the relevant prompt:

- **Speaker sizzle reel from LAI** — when you receive it, drop the video into `/public/videos/uploads/` and use `.claude/prompts/wire-sizzle-reel.md`
- **GA4 Measurement ID** — when you have it, use `.claude/prompts/update-analytics.md`
- **Compression on Unity Seats baseball photo** — flagged as 27MB, should be downsized for performance
- **Additional sheriffs photos** — drop in `/public/images/uploads/sun/` and use `.claude/prompts/wire-sheriffs-photos.md`

## How Klaviyo signups work

Every email form on the site writes into Klaviyo automatically:

- The old **Unity Pledge form** (/unity-pledge) has been retired and no longer writes to the **"Unity Pledge Takers"** list. Pledges now happen in the Break the Algorithm pledge app (Unity Hub), linked from /break-the-algorithm. Old /unity-pledge links forward to /break-the-algorithm (see `next.config.ts`).
- The **GET UNIFIED footer**, **Discover Unity Seats**, and **30 For US** forms all write to a single **"Email Subscribers"** list

Each subscriber profile has a `source` custom property identifying which form they came from (e.g. `Footer`, `Unity Seats`, `30 For US`). Inside Klaviyo you can filter the Email Subscribers list by `source` to see signups per form without needing separate lists.

## When something goes wrong

- **Claude Code suggests something that looks wrong** → don't approve it. Tell Claude what's off and ask it to try again.
- **You committed something and the site broke** → tell Claude Code: "Revert the last commit and push." Site goes back to working in 2 minutes.
- **Something outside Claude's scope (DNS, Vercel config, Klaviyo account changes)** → contact us directly.

## One golden rule

**Always review what Claude Code wants to change before you approve it.** Claude is good but not perfect. Read the diff, make sure it matches what you asked for. If it looks wrong, say so. Claude will adjust.

That's it. Welcome to running your own site.
