# Youth Testimony & Worship Events (`testimony-worship`)

A warm, mobile-first public website for **Youth Testimony & Worship Events**—approachable, Christ-centered music and testimony gatherings ranging from intimate ward piano nights to full-stage stake, multi-stake, and inter-faith worship events.

## Features

- **Event Pages & Songbooks**: Dedicated pages for each gathering (starting with the **Springdale Arkansas Stake Youth — New Year Kickoff & Game Night, January 2027**).
- **Per-Song Rights-Aware Songbook**: Church youth songs verified with incidental, noncommercial church or home use notices (`rightsStatus: 'church-noncommercial'`) display formatted lyrics inline with their required copyright notice and work offline automatically. Third-party songs can use `rightsStatus: 'official-link-only'` alongside device-only local lyrics storage.
- **Offline Sing-Along Mode**: Full-screen lyrics view with font size controls (`A−` / `A+`), Warm Paper / Stage Dark toggle, Screen Wake Lock, and PWA Service Worker caching.
- **Printable Event QR Poster**: Print-ready 8.5×11" poster with artwork and a scannable QR code pointing straight to the event songbook.

## Adding New Songs or Events

- **Songs**: Add a new entry to [`src/data/songs.ts`](src/data/songs.ts) with its verified `rightsStatus` (`'church-noncommercial' | 'public-domain' | 'licensed-permission' | 'official-link-only'`).
- **Events**: Add a new entry to [`src/data/events.ts`](src/data/events.ts) and reference song slugs in `songSlugs`.

## Local Development

```bash
npm install
npm run dev
npm run build
```
