# Milestone 1 — Daybook Personal Cashflow Tracker

Daybook is a personal income and expense tracker built with Semantic HTML5, CSS3, and Vanilla ES6+ JavaScript.

## Highlights

- **Summary Dashboard**: Real-time totals for **Total Inflow**, **Total Outflow**, and **Net Balance** in INR (`₹`).
- **Entry Form**: Supports description, numeric amount (`>= 0.01`), type (`income` / `expense`), category (`Salary`, `Freelance`, `Food`, `Transport`, `Utilities`, `Entertainment`, `Shopping`, `Other`), and date (defaults to today) with client-side validation.
- **Ledger Management**: Displays entries in reverse-chronological order with type filtering (`all`, `income`, `expense`), entry counter, empty-state messaging, and one-click removal.
- **Data Persistence**:
  - Transactions stored in `localStorage` under `daybook_transactions_v1`.
  - Theme selection (`light` / `dark`) stored under `daybook_theme_v1`.
- **CSV Export**: Exports all saved entries to `daybook_YYYY-MM-DD.csv` with properly escaped CSV fields (`ID,Description,Amount,Type,Category,Date`).
- **Theme & Layout**: Warm stone/terracotta light palette and dark Night Mode powered by CSS variables, with responsive breakpoints at `640px` and `920px`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, summary cards, transaction form, ledger list, and header actions |
| `style.css` | Design tokens, light/dark themes, component styles, and responsive grid layout |
| `script.js` | Application state, form validation, rendering, filtering, `localStorage`, and CSV export |

## Running Locally

Open `index.html` directly in any modern web browser, or run a local static server inside this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
