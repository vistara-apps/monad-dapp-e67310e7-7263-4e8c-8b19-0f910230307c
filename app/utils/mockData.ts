import { Loan, LenderPool } from '../types';

export const mockLoans: Loan[] = [
  {
    loanId: '1',
    borrowerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    collateralAmount: 100,
    borrowedAmount: 140,
    interestRate: 5.5,
    repaymentDeadline: Date.now() + 30 * 24 * 60 * 60 * 1000,
    status: 'active',
    creditScoreSnapshot: 'A',
  },
];

export const mockLenderPools: LenderPool[] = [
  {
    poolId: 'pool-a',
    riskTier: 'A',
    totalCapital: 50000,
    totalBorrowedFromPool: 35000,
    interestRateRange: '4.5% - 6.5%',
    apy: 5.8,
  },
  {
    poolId: 'pool-b',
    riskTier: 'B',
    totalCapital: 30000,
    totalBorrowedFromPool: 22000,
    interestRateRange: '7.0% - 9.0%',
    apy: 8.2,
  },
  {
    poolId: 'pool-c',
    riskTier: 'C',
    totalCapital: 15000,
    totalBorrowedFromPool: 10000,
    interestRateRange: '11.0% - 13.0%',
    apy: 12.5,
  },
];
