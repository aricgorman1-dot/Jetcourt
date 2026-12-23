# JetCourt website

The marketing site for JetCourt at jetcourt.com. Next.js on Vercel.

## Post an update

Add a Markdown file to `content/updates/` and push. The site rebuilds and the post appears at the top of the feed.

```md
---
title: Version 1.1 is out
date: 2027-01-15T18:00:00Z
tag: Release
summary: One sentence shown in the feed.
---

The post body, in Markdown.
```

## When a new version reaches the App Store

The footage on the home page shows version 1.2. Until Apple releases it, set `newVersionLive` in `lib/site.ts` to `false` and the page says the new features are coming in the next free update. Set it to `true` on release day.

## Waitlist

The waitlist closed when the game launched and the site no longer takes signups. Earlier signups are still private files in the Vercel Blob store connected to this project (`waitlist/*.json`).

## Run locally

```bash
npm install
npm run dev
```
