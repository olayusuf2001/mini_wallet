# Mini Wallet App 
This repository contains a fully functional Mini Wallet App built using Next.js, Material UI (MUI), and TanStack Query (React Query) for fetching exchange rates and managing app state efficiently..

## Features
- `Start wallet with a default balance of 1000 USD`
- `Deposit / ➖ Withdraw funds with validation`
- `Transaction history (timestamp, amount, type, and balance remaining)`
- `Balance shown in USD and converted currencies via an exchange rate API`
- `Persistent wallet state using localStorage`
- `Loading and error handling for exchange rate requests`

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
yarn dev

## API for exchange rates used
-  https://open.er-api.com/v6/latest/USD

## Folder structure (important files)
- `app/layout.js` - Providers (React Query, MUI theme)
- `app/page.js` - Home page (balance, quick deposit/withdraw)
- `app/transactions/page.js` - Full transaction history
- `components/ThemeRegistry.js` - component to mount MUI theme provider
- `components/QueryProvider.js` - component to mount React Query
- `components/CustomButton/CustomDepositButton.js` - Deposit button
- `components/CustomButton/CustomWithdrawButton.js` - Withdraw button
- `components/CustomDialog/DepositDialog.js` - Deposit dialog
- `components/CustomDialog/WithdrawDialog.js` - Withdraw dialog
- `components/TransactionCard.js` - Transaction card detailing trsansaction carried out
- `utils/formatWalletBalance.js` - format curreny

## 
Host on Github
