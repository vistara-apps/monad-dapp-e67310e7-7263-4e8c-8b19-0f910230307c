'use client';

import { CreditTier } from '../types';
import { getCreditTierColor, getCreditTierBgColor } from '../utils/creditScore';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';

interface CreditScoreDisplayProps {
  tier: CreditTier;
  score?: number;
  loading?: boolean;
}

export function CreditScoreDisplay({ tier, score, loading }: CreditScoreDisplayProps) {
  if (loading) {
    return (
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="h-12 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <ShieldCheckIcon className={`w-6 h-6 ${getCreditTierColor(tier)}`} />
        <h3 className="text-lg font-semibold text-gray-200">Credit Score</h3>
      </div>
      
      <div className="flex items-baseline gap-3">
        <div className={`text-5xl font-bold ${getCreditTierColor(tier)}`}>
          {tier}
        </div>
        {score && (
          <div className="text-2xl text-gray-400">
            {score}
          </div>
        )}
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getCreditTierBgColor(tier)} text-white`}>
          {tier === 'A' ? 'Excellent' : tier === 'B' ? 'Good' : tier === 'C' ? 'Fair' : 'Unrated'}
        </div>
      </div>
      
      <div className="mt-4 text-sm text-gray-400">
        Last updated: {new Date().toLocaleDateString()}
      </div>
    </div>
  );
}
