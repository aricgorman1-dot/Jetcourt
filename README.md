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

## App Store releases

New versions post themselves. Every 10 minutes at most, the site asks Apple's public listing which version is live (`lib/releases.ts`). Once an update is approved and released (press Release in App Store Connect if the version is on manual release), "Version X is out" appears in the feed with the "What's New" text. Apple updates each country's listing separately, so the site checks the US, UK and Canada and uses the newest version.

To write your own post for a version, add `version: "1.2"` (in quotes) to its front matter. It replaces the automatic entry.

Past versions are kept in `releases.json` in the Blob store.

The home page footage shows the version in `footageVersion` (`lib/site.ts`). Until that version is live, the page labels it "Coming in the next free update". The label goes away by itself.

## Waitlist

The waitlist closed when the game launched and the site no longer takes signups. Earlier signups are still private files in the Vercel Blob store connected to this project (`waitlist/*.json`).

## Run locally

```bash
npm install
npm run dev
```
