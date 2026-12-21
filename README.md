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

## Launch day

Set `appStoreUrl` in `lib/site.ts` to the App Store listing URL. The "Coming soon" button becomes a download link.

## Waitlist

Signups are saved as private files in the Vercel Blob store connected to this project (`waitlist/*.json`). The site needs the `BLOB_READ_WRITE_TOKEN` environment variable, which Vercel sets when the store is connected.

## Run locally

```bash
npm install
npm run dev
```
