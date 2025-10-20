# CreditFlow - Undercollateralized Lending on Monad

A decentralized application for undercollateralized lending based on verifiable on-chain credit scores.

## Features

- **Credit Scoring**: Verifiable on-chain reputation system (A/B/C tiers)
- **Undercollateralized Loans**: Borrow up to 140% of collateral with good credit
- **Lender Pools**: Risk-tiered pools for yield generation
- **Loan Management**: Comprehensive dashboard for tracking loans and credit

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet integration
- Viem v2 for blockchain interactions
- Tailwind CSS for styling
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Connect your wallet and switch to Monad Testnet (Chain ID: 10143)

## Monad Integration

- **Network**: Monad Testnet
- **Chain ID**: 10143
- **RPC**: https://testnet.monad.xyz
- **Explorer**: https://explorer.monad.xyz
- **Gas Token**: MON

## How It Works

1. **Connect Wallet**: Connect your wallet and the app will assess your credit score
2. **Check Credit**: View your credit tier (A/B/C) and available borrowing limits
3. **Borrow**: Lock collateral and borrow more than your collateral amount
4. **Lend**: Contribute to risk-tiered pools and earn yield
5. **Manage**: Track loans, repayments, and earnings in the dashboard

## Credit Tiers

- **Tier A**: 140% LTV, 5.5% APR (Excellent)
- **Tier B**: 125% LTV, 8.0% APR (Good)
- **Tier C**: 110% LTV, 12.0% APR (Fair)
- **Unrated**: 80% LTV, 15.0% APR (Overcollateralized)

## License

MIT
