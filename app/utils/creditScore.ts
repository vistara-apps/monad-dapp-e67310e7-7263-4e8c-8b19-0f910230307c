import { CreditTier, CreditAssessment } from '../types';

// Mock Vistara VerifAgents API - simulates credit score assessment
export async function fetchCreditScore(walletAddress: string): Promise<CreditAssessment> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate deterministic score based on wallet address
  const hash = walletAddress.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const score = 300 + (hash % 550); // Score between 300-850
  
  let tier: CreditTier;
  if (score >= 720) tier = 'A';
  else if (score >= 640) tier = 'B';
  else if (score >= 560) tier = 'C';
  else tier = 'UNRATED';
  
  return {
    walletAddress,
    creditScoreTier: tier,
    lastAssessmentDate: Date.now(),
    score,
  };
}

export function getCreditTierColor(tier: CreditTier): string {
  switch (tier) {
    case 'A': return 'text-green-400';
    case 'B': return 'text-blue-400';
    case 'C': return 'text-yellow-400';
    default: return 'text-gray-400';
  }
}

export function getCreditTierBgColor(tier: CreditTier): string {
  switch (tier) {
    case 'A': return 'bg-green-500';
    case 'B': return 'bg-blue-500';
    case 'C': return 'bg-yellow-500';
    default: return 'bg-gray-500';
  }
}

export function getMaxLoanToValue(tier: CreditTier): number {
  switch (tier) {
    case 'A': return 1.4; // 140% LTV
    case 'B': return 1.25; // 125% LTV
    case 'C': return 1.1; // 110% LTV
    default: return 0.8; // 80% LTV (overcollateralized)
  }
}

export function getInterestRate(tier: CreditTier): number {
  switch (tier) {
    case 'A': return 5.5;
    case 'B': return 8.0;
    case 'C': return 12.0;
    default: return 15.0;
  }
}
