# Mini Wallet App 

This repository is a ready-to-run  the "Mini Wallet App" assessment.
It uses **Next.js**, **Material UI**, and **TanStack Query** (React Query) for fetching exchange rates.

## Features
- Start wallet with default balance of 1000 USD
- Deposit / Withdraw with validation
- Transaction history (with timestamp, amount, type, balance remaining)
- Balance shown in USD + converted currencies using exchange rates API
- Persistent state in localStorage

## Bonus
- Loading and error handling for exchange rates

## Setup (local)
1. Install dependencies:
```bash
npm install
# or
yarn
```
2. Run dev server:
```bash
npm run dev
```

## API for exchange rates used
https://open.er-api.com/v6/latest/USD

## Folder structure (important files)
- `pages/_app.js` - Providers (React Query, MUI theme)
- `pages/page.js` - Home page (balance, quick deposit/withdraw)
- `pages/transactions.js` - Full transaction history
- `components/BalanceCard.jsx` - Balance display
- `components/TransactionDialog.jsx` - Deposit/Withdraw dialog
- `components/TransactionList.jsx` - Transaction list & helpers
- `lib/exchange.js` - Exchange rate fetcher using axios
- `utils/localStore.js` - localStorage helpers

## 
Deploy on Github
