# This Week in Blood

Independent weekly roundup of the Blood programming language, published by Njølstad Digital at [https://blood.njolstad.no](https://blood.njolstad.no).

This project is not affiliated with Anomaly.

## Requirements

- Node.js 22.23.4 or newer (see `.nvmrc`)

## Build

```bash
npm install
npm run build
```

The static site is written to `dist/`. Preview it with `npm run preview`.

## Add an issue

1. Copy the latest file in `src/content/issues/`.
2. Name the new file with the next zero-padded issue number, for example `002.md`.
3. Update the frontmatter:

```md
---
title: "This Week in Blood #2"
issue: 2
pubDate: 2027-01-07
period: "1–7 January 2027"
description: "One-sentence summary for the home page, RSS, and social cards."
---
```

4. Write the issue in Markdown under the frontmatter. Keep every source link.
5. Run `npm run build`. The new issue appears on the home page, at `/issues/002/`, in `/rss.xml`, and in the sitemap.

## Cloudflare Pages

Deploy with Wrangler or the Cloudflare dashboard:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js version | `22.23.4` (`NODE_VERSION`, or the committed `.nvmrc`) |

Cloudflare Pages v3 already defaults to Node 22.23.4. Keep that version or newer so Astro can build.

## License

The site code is MIT licensed. See [LICENSE](LICENSE).
