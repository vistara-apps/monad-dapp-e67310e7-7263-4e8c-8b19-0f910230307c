'use client';

import { LenderPool } from '../types';
import { getCreditTierColor, getCreditTierBgColor } from '../utils/creditScore';
import { useState } from 'react';
import { ChartBarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface LenderPoolCardProps {
  pool: LenderPool;
}

export function LenderPoolCard({ pool }: LenderPoolCardProps) {
  const [amount, setAmount] = useState('');
  const [isContributing, setIsContributing] = useState(false);

  const utilizationRate = (pool.totalBorrowedFromPool / pool.totalCapital) * 100;

  const handleContribute = async () => {
    setIsContributing(true);
    // Mock contribution - in production, this would interact with smart contract
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsContributing(false);
    setAmount('');
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg hover:border-purple-500 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg ${getCreditTierBgColor(pool.riskTier)} flex items-center justify-center text-white font-bold text-xl`}>
            {pool.riskTier}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200">
              Tier {pool.riskTier} Pool
            </h3>
            <p className="text-sm text-gray-400">
              {pool.riskTier === 'A' ? 'Low Risk' : pool.riskTier === 'B' ? 'Medium Risk' : 'High Risk'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-400">{pool.apy}%</div>
          <div className="text-xs text-gray-400">APY</div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Total Capital</span>
          <span className="text-white font-medium">${pool.totalCapital.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Borrowed</span>
          <span className="text-white font-medium">${pool.totalBorrowedFromPool.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Utilization</span>
          <span className={`font-medium ${utilizationRate > 80 ? 'text-red-400' : utilizationRate > 60 ? 'text-yellow-400' : 'text-green-400'}`}>
            {utilizationRate.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Interest Range</span>
          <span className="text-blue-400 font-medium">{pool.interestRateRange}</span>
        </div>
      </div>

      <div className="w-full bg-gray-900 rounded-full h-2 mb-6">
        <div
          className={`h-2 rounded-full ${utilizationRate > 80 ? 'bg-red-500' : utilizationRate > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
          style={{ width: `${utilizationRate}%` }}
        ></div>
      </div>

      <div className="space-y-3">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount to contribute (USDC)"
          className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleContribute}
          disabled={isContributing || !amount || parseFloat(amount) <= 0}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2"
        >
          <CurrencyDollarIcon className="w-4 h-4" />
          {isContributing ? 'Contributing...' : 'Contribute to Pool'}
        </button>
      </div>
    </div>
  );
}
