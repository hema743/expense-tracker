# Royal Ledger — Expense Tracker

A fully responsive expense tracker built with React + Vite, styled in a
"royal treasury" theme: deep royal blue panels, gold foil accents, and
wax-seal style category badges. No plain white or generic blue anywhere —
every surface is either royal blue, ink navy, gold, or the warm parchment
text color.

## Features

- Add, edit, and delete income/expense entries
- Royal "seal" badge per category (food, transport, bills, salary, etc.)
- Live treasury summary: balance, income, expenses
- Filter by type, category, and search by description
- Gold donut chart of this month's spending by category (Recharts)
- Data persists to `localStorage` — refresh-safe, no backend needed
- Fully responsive: sidebar layout on desktop, stacked cards + floating
  action button on mobile
- Accessible: keyboard-focus rings, `aria` labels, reduced-motion support

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # serve the production build locally
```

The production files are emitted to `dist/`.

## Project structure

```
src/
  components/
    Header.jsx           top bar with crest logo + "New Entry"
    SummaryCards.jsx      balance / income / expense plaques
    Filters.jsx           type toggle, category select, search
    TransactionForm.jsx   add/edit modal panel
    TransactionList.jsx   list wrapper + empty state
    TransactionItem.jsx   single ledger row
    SealBadge.jsx         signature wax-seal category badge
    CategoryChart.jsx     gold donut chart of monthly spend
  utils/
    categories.js         category definitions + chart palette
    storage.js             localStorage persistence + seed data
    format.js               currency/date formatting helpers
  App.jsx                  state, filtering, layout
  App.css                  component styles (royal blue + gold theme)
  index.css                design tokens, global resets
```

## Customizing the palette

All colors are CSS custom properties defined at the top of `src/index.css`
under `:root`. Adjust `--royal-*` and `--gold-*` values to retune the theme
without touching component files.
