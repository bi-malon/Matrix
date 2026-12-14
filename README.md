# Community & Transit Noticeboard + Form QA

Next.js (App Router) + plain CSS. No backend, no secrets, no env variables.

## Run
```bash
npm install
npm run dev     # http://localhost:3000
```

## Features
- `/` Notices and `/routes` Routes & Alerts (Next.js App Router)
- Instant search + category and priority filters (React state)
- Bookmarks via Context API, kept across views and reloads (localStorage), saved counter + "Saved" filter
- Empty state when nothing matches
- `/submit` form: required fields, min/max lengths, email/phone check, whitespace-only blocked, inline errors, Reset
- Submitted items show up in the lists

## Security notes
- All user text is rendered through React (auto-escaped); no `dangerouslySetInnerHTML`
- Contact details are validated but never stored or displayed
- No credentials or tokens in the source

## Structure
```
app/         pages (/, /routes, /submit) + layout + css
components/  Nav, ItemList, ItemCard
context/     BoardContext (items + bookmarks)
lib/         seed data + constants
```

## Extras
- Dark theme by default with a Light/Dark toggle (remembered)
- Live updates board with a real-time clock
- Saved Items side panel with remove buttons
- Global search in the header, shared by both views
