# FinLedger — Finance Dashboard

A clean, modern, and interactive Finance Dashboard built with React. Designed to demonstrate strong frontend development practices, thoughtful UI/UX design, and well-structured component architecture.

---

## Live Preview

Open `index.html` after running the dev server, or deploy to any static host (Vercel, Netlify).

---

## Tech Stack

| Layer         | Choice                                |
|---------------|---------------------------------------|
| Framework     | React 18 (functional components + hooks) |
| Styling       | Inline styles with CSS variables (zero deps) |
| Charts        | Custom SVG charts (no chart library needed) |
| State         | Context API + `useState` / `useMemo` |
| Fonts         | Sora (headings) + DM Sans (body)     |
| Build         | Vite                                  |

---

## Features

### Dashboard Overview
- Summary stat cards: Total Balance, Income, Expenses with delta indicators
- Interactive SVG line chart — hover for monthly income/savings tooltips
- Interactive donut chart — hover segments to highlight spending categories
- Recent transactions table

### Transactions
- Full transactions table (seed data + your edits)
- **Search** by description or category
- **Filter** by type (Income / Expense), category, and **date range**
- **Group by month** — section headers in the table
- **Sortable columns** — click Date or Amount headers to sort asc/desc
- **Export** current filtered list as **CSV** or **JSON**
- Empty state with friendly message
- Row hover effects

### Role-Based UI
- **Admin** — full CRUD: Add, Edit, Delete transactions
- **Viewer** — read-only mode with badge indicator; all mutation controls hidden
- Switchable via top-right dropdown

### Insights
- Top spending category with percentage share
- Month-over-month expense change (June vs May)
- Savings rate calculation
- Monthly bar comparison (6 months)
- Category progress bars
- 3 key observations with contextual color coding

### UX Details
- Dark mode toggle (top navbar)
- Collapsible sidebar (hamburger toggle)
- Smooth page transition animations
- Modal with form validation for add/edit
- Responsive layout (works on tablets and desktop)
- Custom scrollbar styling

### Optional enhancements (assignment “nice-to-have”)
- **localStorage** — transactions persist across reloads (`src/utils/persist.js`)
- **Mock API** — first visit loads data via `fetchTransactions()` in `src/api/mockTransactionsApi.js` (delayed Promise); later visits use cache from localStorage
- **Export** — CSV / JSON download of the **filtered** list (`src/utils/exportTransactions.js`)
- **Advanced filtering** — date range + optional **group by month**

---

## Design Decisions

**Typography**: Sora for headings (geometric, confident) paired with DM Sans for body (readable, modern). Avoids generic choices like Inter.

**Color System**: A structured theme object (`src/utils/theme.js`) with light and dark variants. Every color is token-based — no magic hex values scattered through components.

**No chart library**: Charts are custom SVG, giving full control over interaction, theming, and animation without a 200KB dependency.

**State management**: Context API is sufficient here. `AppContext` owns all shared state. Components consume only what they need via `useApp()`. No prop drilling.

**Component structure**: Reusable primitives (`Card`, `StatCard`, `Badge`, `Button`) live in `components/ui`. Feature-specific pages live in `features/`. Layout components (`Sidebar`, `Topbar`) are isolated.

---

## Folder Structure

```
src/
├── api/            # mockTransactionsApi.js — simulated async load
├── components/
│   ├── ui/         # Card, Badge, Button, TransactionModal
│   ├── layout/     # Sidebar, Topbar
│   └── charts/     # TrendChart, DonutChart (custom SVG)
├── features/
│   ├── dashboard/  # DashboardPage
│   ├── transactions/ # TransactionsPage
│   └── insights/   # InsightsPage
├── context/        # AppContext (global state)
├── data/           # Mock transactions + monthly data
├── hooks/          # useBreakpoint
├── utils/          # theme, persist (localStorage), exportTransactions
└── App.jsx         # Root shell + routing
```

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

**Requirements**: Node.js 18+, npm 9+

---

## Notes

- Data is mock; the first load is simulated with **`fetchTransactions()`**; afterwards **`localStorage`** keeps your list in sync.
- Role switching is frontend-only simulation.
- To reset to the original seed file only, clear site data for this origin or remove the key `finledger_transactions_v1` from localStorage.
