# Daybook — Personal Income & Expense Tracker

A lightweight, responsive personal cashflow tracker built with **Semantic HTML5**, **CSS3**, and **Vanilla ES6+ JavaScript**—with zero external dependencies.

## Features

- **Live Financial Summary**: Automatically calculates and displays **Total Inflow**, **Total Outflow**, and **Net Balance** formatted in Indian Rupees (`₹`, `en-IN` locale).
- **Record Entries with Validation**: Log income or expense entries with description, amount, entry type, category, and date (defaults to today) with inline validation messages.
- **Categories Supported**: Salary, Freelance, Food & Dining, Transport, Utilities & Bills, Entertainment, Shopping, and Other.
- **Filterable Ledger History**: View entries newest-first, filter by **All Entries**, **Income Only**, or **Expenses Only**, and remove entries with instant recalculation.
- **Local Storage Persistence**: Transactions (`daybook_transactions_v1`) and theme preference (`daybook_theme_v1`) are stored locally in the browser.
- **Day / Night Mode**: Toggle between warm light mode and dark mode with smooth transitions.
- **CSV Export**: Download your transaction history as `daybook_YYYY-MM-DD.csv` (`ID, Description, Amount, Type, Category, Date`).
- **Responsive & Accessible**: Mobile-first layout adapting cleanly to tablet (`>= 640px`) and desktop (`>= 920px`) screens, with semantic HTML and ARIA live regions.

## Project Structure

```text
p1/
├── README.md
└── milestone-1-tracker/
    ├── index.html      # Semantic HTML5 layout and form structure
    ├── style.css       # Custom properties, light/dark themes, responsive grid
    ├── script.js       # State management, validation, localStorage, CSV export
    └── README.md       # Milestone 1 documentation
```

## Getting Started

No build step or package installation is required.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Mcharuni/Daybook.git
   cd Daybook
   ```
2. **Open the application**:
   - Open `milestone-1-tracker/index.html` directly in your browser, **or**
   - Serve the `milestone-1-tracker` folder with a local server (e.g., VS Code Live Server or `python -m http.server`).

## Usage

1. Enter a **Description**, **Amount (₹)**, **Entry Type** (Expense or Income), **Category**, and **Date**, then click **Save Entry**.
2. Review your updated **Total Inflow**, **Total Outflow**, and **Net Balance** cards at the top.
3. Use the dropdown in **Ledger Entries** to filter between all entries, income only, or expenses only.
4. Click **Remove** on any item to delete it from the ledger.
5. Click **Export CSV** in the header to download a spreadsheet-ready backup of your transactions.
6. Click **Night Mode / Day Mode** to switch themes.

## Tech Stack

- **HTML5**: Semantic elements (`header`, `main`, `section`, `article`, `footer`) and accessible form controls.
- **CSS3**: CSS custom properties, Flexbox, CSS Grid, responsive media queries, and tabular numerals.
- **JavaScript (ES6+)**: Modular IIFE architecture, DOM manipulation, `localStorage`, and `Blob`-based CSV generation.
