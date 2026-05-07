# US United — Next.js Migration

Migration of the Webflow-built [us-united.org](https://www.us-united.org) site to Next.js 16 (App Router) on Vercel.

## `_webflow-source/`

This directory is the **raw, unmodified Webflow export** — committed intentionally so the original HTML, CSS, JS, and assets remain available as a reference while pages are ported one-by-one to React. It is not part of the Next.js build (the leading underscore keeps it outside Next's routing) and should not be deleted until the migration is complete and signed off.

Asset directories are also mirrored into `public/` so existing relative paths in the Webflow CSS/HTML (`images/...`, `videos/...`, `fonts/...`, `documents/...`) resolve at runtime:

- `public/images/` ← `_webflow-source/images/`
- `public/videos/` ← `_webflow-source/videos/`
- `public/fonts/` ← `_webflow-source/fonts/`
- `public/documents/` ← `_webflow-source/documents/`
- `public/webflow-css/` ← `_webflow-source/css/`
- `public/webflow.js` ← `_webflow-source/js/webflow.js`

## Getting started

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```
