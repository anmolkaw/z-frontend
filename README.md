# Finance Dashboard UI

A complete frontend Finance Dashboard project built with **React + Vite**, **Tailwind CSS**, **Recharts**, and **Zustand**.

This dashboard helps users track financial activity with a clear summary view, transaction management tools, visual charts, and calculated insights.

## Features

### Dashboard Overview
- Summary cards for:
  - Total Balance
  - Total Income
  - Total Expenses
- Balance trend line chart (time-based)
- Spending breakdown donut chart (category-based)

### Transactions Section
- Transaction list/table with:
  - Date
  - Category
  - Type (Income / Expense)
  - Amount
- Search by text/category/date/type
- Filter by transaction type
- Sort by date or amount
- Empty state when no results exist

### Role-Based UI (Simulated)
- Role switcher in navbar:
  - `Viewer`: can view data only
  - `Admin`: can add, edit, and delete transactions
- Admin-only transaction form and row actions

### Insights Section
- Highest spending category
- Monthly expense comparison (current vs previous month)
- Net position and largest transaction observation

### State Management (Zustand)
- Centralized state for:
  - Transactions
  - Filters/search/sort
  - Role
  - Dark mode
- Persisted in `localStorage`

### Optional Enhancements Included
- Dark mode toggle
- CSV export for filtered transactions
- Mock loading skeleton for better UX
- LocalStorage persistence
- Mock async CRUD simulation using `setTimeout`
- Toast notifications for add/edit/delete actions

## Tech Stack
- **React 18**
- **Vite 5**
- **Tailwind CSS 3**
- **Recharts**
- **Zustand**
- **Lucide React** icons

## Project Structure

```text
src/
  components/
    Navbar.jsx
    SummaryCard.jsx
    TransactionTable.jsx
    FilterBar.jsx
    BalanceLineChart.jsx
    SpendingPieChart.jsx
    InsightsPanel.jsx
    TransactionForm.jsx
    LoadingSkeleton.jsx
    ToastStack.jsx
  pages/
    DashboardPage.jsx
  hooks/
    useDashboardData.js
    useMockLoading.js
  store/
    financeStore.js
    toastStore.js
  utils/
    formatters.js
    transactionUtils.js
    csv.js
    mockApi.js
  data/
    transactions.js
  App.jsx
  main.jsx
  styles.css
```

## Setup Instructions

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

## Design Notes
- Clean card-based layout with responsive grids
- Mobile-friendly transaction cards + desktop table
- Consistent visual tokens via CSS variables and Tailwind extensions
- Accessible form controls and button labels

## Data Model

Transactions are mock/static and follow:

```js
{
  id: string,
  date: string,      // YYYY-MM-DD
  amount: number,
  category: string,
  type: 'income' | 'expense'
}
```

## Future Improvements
- Pagination/virtualization for large transaction datasets
- Unit tests for utilities and store actions
- E2E tests for role-based interactions
