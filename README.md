# Testimony Worship

A warm, mobile-first public website for **Testimony Worship**—a series of approachable Latter-day Saint youth music gatherings around the piano (ward, multi-ward, stake, multi-stake, and inter-faith).

## Features

- **Event Pages & Songbooks**: Dedicated pages for each gathering (starting with the **Springdale Arkansas Stake Youth — New Year Kickoff & Game Night, January 2027**).
- **Copyright-Safe Song Library**: Links directly to official `churchofjesuschrist.org` lyrics, PDF sheet music, official *Strive to Be* YouTube videos, related scriptures, and reflection prompts—without redistributing copyrighted lyrics publicly.
- **Offline Sing-Along / Piano Mode**: Full-screen lyrics view with font size controls (`A−` / `A+`), Warm Paper / Stage Dark toggle, Screen Wake Lock, and device-only local lyrics storage (paste or import/export `.json` packs stored strictly in browser `localStorage`, cached for offline use via Service Worker).
- **Printable Piano Station QR Poster**: Print-ready 8.5×11" card with a scannable QR code pointing straight to the event songbook.

## Adding New Songs or Events

- **Songs**: Add a new entry to [`src/data/songs.ts`](src/data/songs.ts). Set `rightsStatus` to `'official-link-only'` for copyrighted works, or `'public-domain'` / `'licensed-permission'` if lyrics may be bundled inline.
- **Events**: Add a new entry to [`src/data/events.ts`](src/data/events.ts) and reference song slugs in `songSlugs`.

## Local Development

```bash
npm install
npm run dev
npm run build
```
