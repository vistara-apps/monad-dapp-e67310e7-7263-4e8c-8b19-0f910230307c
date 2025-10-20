'use client';

import { Loan } from '../types';
import { getCreditTierColor } from '../utils/creditScore';
import { ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface LoanStatusCardProps {
  loan: Loan;
}

export function LoanStatusCard({ loan }: LoanStatusCardProps) {
  const daysUntilDue = Math.ceil((loan.repaymentDeadline - Date.now()) / (1000 * 60 * 60 * 24));
  const totalRepayment = loan.borrowedAmount * (1 + loan.interestRate / 100);

  const statusConfig = {
    active: { icon: ClockIcon, color: 'text-blue-400', bg: 'bg-blue-500' },
    repaid: { icon: CheckCircleIcon, color: 'text-green-400', bg: 'bg-green-500' },
    defaulted: { icon: XCircleIcon, color: 'text-red-400', bg: 'bg-red-500' },
  };

  const config = statusConfig[loan.status];
  const StatusIcon = config.icon;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <StatusIcon className={`w-6 h-6 ${config.color}`} />
          <div>
            <h3 className="text-lg font-semibold text-gray-200">Loan #{loan.loanId}</h3>
            <p className="text-sm text-gray-400">Credit Tier: <span className={getCreditTierColor(loan.creditScoreSnapshot)}>{loan.creditScoreSnapshot}</span></p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} text-white`}>
          {loan.status.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Collateral</div>
          <div className="text-lg font-semibold text-white">{loan.collateralAmount} USDC</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Borrowed</div>
          <div className="text-lg font-semibold text-purple-400">{loan.borrowedAmount} USDC</div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">Interest Rate</span>
          <span className="text-white font-medium">{loan.interestRate}% APR</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Total Repayment</span>
          <span className="text-white font-medium">{totalRepayment.toFixed(2)} USDC</span>
        </div>
        {loan.status === 'active' && (
          <div className="flex justify-between">
            <span className="text-gray-400">Days Until Due</span>
            <span className={`font-medium ${daysUntilDue < 7 ? 'text-red-400' : 'text-green-400'}`}>
              {daysUntilDue} days
            </span>
          </div>
        )}
      </div>

      {loan.status === 'active' && (
        <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium text-sm transition-all duration-200">
          Repay Loan
        </button>
      )}
    </div>
  );
}
