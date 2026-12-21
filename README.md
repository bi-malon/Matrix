# Sheger Board: Community & Transit Noticeboard + Form QA

A small web app where people can read community notices and transit route alerts,
save the ones they care about, and submit new ones through a validated form.

Live site: [your Netlify link]

## How to run it

1. Install Node.js 18.17 or newer.
2. In the project folder, run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Pages

- `/` shows community notices.
- `/routes` shows transit route alerts.
- `/submit` is the form to add a new notice or alert.

## What it does

- Search by keyword (works on both list pages).
- Filter by category and priority.
- Save and unsave items. Saved items stay when you switch pages or reload.
- A "Saved" counter and a Saved Items panel.
- Dark mode and light mode, remembered between visits.
- A message when nothing matches the search or filters.

## Form rules

- Title: 3 to 60 characters.
- Category: required.
- Location or route: 2 to 40 characters.
- Contact: a valid email or an Ethiopian phone number.
- Description: 10 to 300 characters.
- Spaces-only input is rejected. Errors show under each field.
- The contact field is checked but never saved or shown.

## Safety

- All text is rendered through React, so it is escaped (no `dangerouslySetInnerHTML`).
- No passwords, tokens or keys are in the code.
- Security headers are set in `next.config.js`.

## Good to know

- The notices and routes are sample data stored in `lib/data.js`. There is no backend or database.
- Items you submit and your saved items are kept in your own browser (localStorage).
- The live clock shows `--:--:--` for a moment while the page loads.

## Folder layout

- `app/` has the pages, layout and styles.
- `components/` has the cards, list, navigation, live board and saved panel.
- `context/` holds the shared state (items, saved items, search, theme).
- `lib/` holds the sample data and constants.

## Development notes

[Write this part honestly in your own words. For example: "I used an AI assistant (Claude)
to help build the first version of this project. After Matrixo's feedback I made the
fixes myself and went through the code so I can explain it." Change it to match what
really happened.]