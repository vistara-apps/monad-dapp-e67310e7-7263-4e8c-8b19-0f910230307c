export type CreditTier = 'A' | 'B' | 'C' | 'UNRATED';

export interface User {
  walletAddress: string;
  creditScoreTier: CreditTier;
  totalCollateralLocked: number;
  totalBorrowedAmount: number;
  availableBorrowLimit: number;
}

export interface Loan {
  loanId: string;
  borrowerAddress: string;
  collateralAmount: number;
  borrowedAmount: number;
  interestRate: number;
  repaymentDeadline: number;
  status: 'active' | 'repaid' | 'defaulted';
  creditScoreSnapshot: CreditTier;
}

export interface LenderPool {
  poolId: string;
  riskTier: CreditTier;
  totalCapital: number;
  totalBorrowedFromPool: number;
  interestRateRange: string;
  apy: number;
}

export interface CreditAssessment {
  walletAddress: string;
  creditScoreTier: CreditTier;
  lastAssessmentDate: number;
  score: number;
}
