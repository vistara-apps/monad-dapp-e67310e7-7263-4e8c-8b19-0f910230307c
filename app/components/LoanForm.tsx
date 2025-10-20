'use client';

import { useState } from 'react';
import { CreditTier } from '../types';
import { getMaxLoanToValue, getInterestRate } from '../utils/creditScore';
import { useSendTransaction, useSwitchChain, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';
import { BanknotesIcon, LockClosedIcon } from '@heroicons/react/24/outline';

interface LoanFormProps {
  creditTier: CreditTier;
  variant: 'borrow' | 'repay';
}

export function LoanForm({ creditTier, variant }: LoanFormProps) {
  const [collateralAmount, setCollateralAmount] = useState('100');
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const { chain } = useAccount();

  const maxLTV = getMaxLoanToValue(creditTier);
  const interestRate = getInterestRate(creditTier);
  const borrowAmount = parseFloat(collateralAmount || '0') * maxLTV;

  const handleBorrow = async () => {
    try {
      setTxStatus('pending');
      
      if (chain?.id !== monadTestnet.id) {
        await switchChain({ chainId: monadTestnet.id });
      }

      // Mock transaction - in production, this would interact with smart contract
      await sendTransaction({
        to: '0x0000000000000000000000000000000000000000',
        value: parseEther('0.001'),
      });

      setTxStatus('success');
      setTimeout(() => setTxStatus('idle'), 3000);
    } catch (error) {
      console.error('Transaction failed:', error);
      setTxStatus('error');
      setTimeout(() => setTxStatus('idle'), 3000);
    }
  };

  if (variant === 'repay') {
    return (
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
        <h3 className="text-xl font-semibold text-gray-200 mb-6 flex items-center gap-2">
          <BanknotesIcon className="w-6 h-6 text-green-400" />
          Repay Loan
        </h3>
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Amount Due</div>
            <div className="text-2xl font-bold text-white">147.25 USDC</div>
            <div className="text-xs text-gray-500 mt-1">Principal + Interest</div>
          </div>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-all duration-200 shadow-md">
            Repay Loan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
      <h3 className="text-xl font-semibold text-gray-200 mb-6 flex items-center gap-2">
        <LockClosedIcon className="w-6 h-6 text-purple-400" />
        Borrow Funds
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Collateral Amount (USDC)
          </label>
          <input
            type="number"
            value={collateralAmount}
            onChange={(e) => setCollateralAmount(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="100"
          />
        </div>

        <div className="bg-gray-900 rounded-lg p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Max Borrow Amount</span>
            <span className="text-white font-semibold">{borrowAmount.toFixed(2)} USDC</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Loan-to-Value Ratio</span>
            <span className="text-purple-400 font-semibold">{(maxLTV * 100).toFixed(0)}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Interest Rate (APR)</span>
            <span className="text-blue-400 font-semibold">{interestRate}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Repayment Period</span>
            <span className="text-white font-semibold">30 days</span>
          </div>
        </div>

        <button
          onClick={handleBorrow}
          disabled={txStatus === 'pending' || !collateralAmount || parseFloat(collateralAmount) <= 0}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-all duration-200 shadow-md"
        >
          {txStatus === 'pending' ? 'Processing...' : txStatus === 'success' ? 'Success!' : txStatus === 'error' ? 'Failed - Try Again' : 'Borrow Funds'}
        </button>

        {creditTier === 'UNRATED' && (
          <div className="bg-yellow-900 bg-opacity-20 border border-yellow-700 rounded-lg p-4">
            <p className="text-sm text-yellow-400">
              Your credit tier limits borrowing capacity. Build your on-chain reputation to unlock better terms.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
