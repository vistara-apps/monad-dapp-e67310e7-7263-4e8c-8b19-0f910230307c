'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from './components/WalletConnect';
import { CreditScoreDisplay } from './components/CreditScoreDisplay';
import { LoanForm } from './components/LoanForm';
import { LenderPoolCard } from './components/LenderPoolCard';
import { DashboardWidget } from './components/DashboardWidget';
import { LoanStatusCard } from './components/LoanStatusCard';
import { useState, useEffect } from 'react';
import { fetchCreditScore } from './utils/creditScore';
import { CreditAssessment, CreditTier } from './types';
import { mockLoans, mockLenderPools } from './utils/mockData';
import { BanknotesIcon, ChartBarIcon, ShieldCheckIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Page() {
  const { address, isConnected } = useAccount();
  const [creditAssessment, setCreditAssessment] = useState<CreditAssessment | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'borrow' | 'lend'>('dashboard');

  useEffect(() => {
    if (address && isConnected) {
      setLoading(true);
      fetchCreditScore(address).then((assessment) => {
        setCreditAssessment(assessment);
        setLoading(false);
      });
    }
  }, [address, isConnected]);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900 bg-opacity-80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <BanknotesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">CreditFlow</h1>
                <p className="text-xs text-gray-400">Undercollateralized Lending</p>
              </div>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mb-6">
              <ShieldCheckIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Welcome to CreditFlow
            </h2>
            <p className="text-gray-400 max-w-md mb-8">
              Access undercollateralized loans based on your on-chain reputation. Connect your wallet to get started.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <ShieldCheckIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Credit Scoring</h3>
                <p className="text-sm text-gray-400">
                  Verifiable on-chain reputation determines your borrowing power
                </p>
              </div>
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <BanknotesIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Undercollateralized</h3>
                <p className="text-sm text-gray-400">
                  Borrow up to 140% of your collateral with good credit
                </p>
              </div>
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <ChartBarIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Earn Yield</h3>
                <p className="text-sm text-gray-400">
                  Lend to risk-tiered pools and earn competitive returns
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex gap-2 mb-8 bg-gray-800 p-1 rounded-lg border border-gray-700 w-fit">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'dashboard'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('borrow')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'borrow'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Borrow
              </button>
              <button
                onClick={() => setActiveTab('lend')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'lend'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Lend
              </button>
            </div>

            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <CreditScoreDisplay
                    tier={creditAssessment?.creditScoreTier || 'UNRATED'}
                    score={creditAssessment?.score}
                    loading={loading}
                  />
                  <DashboardWidget
                    title="Available to Borrow"
                    value="$140"
                    subtitle="Based on your credit tier"
                    icon={<BanknotesIcon className="w-8 h-8" />}
                    trend="up"
                    trendValue="40% above collateral"
                  />
                  <DashboardWidget
                    title="Total Borrowed"
                    value="$0"
                    subtitle="No active loans"
                    icon={<ChartBarIcon className="w-8 h-8" />}
                  />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Active Loans</h2>
                  {mockLoans.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {mockLoans.map((loan) => (
                        <LoanStatusCard key={loan.loanId} loan={loan} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-gray-800 rounded-xl p-12 border border-gray-700 text-center">
                      <BanknotesIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">No active loans. Start borrowing to see your loans here.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Borrow Tab */}
            {activeTab === 'borrow' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Borrow Funds</h2>
                  <LoanForm
                    creditTier={creditAssessment?.creditScoreTier || 'UNRATED'}
                    variant="borrow"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Your Credit Profile</h2>
                  <CreditScoreDisplay
                    tier={creditAssessment?.creditScoreTier || 'UNRATED'}
                    score={creditAssessment?.score}
                    loading={loading}
                  />
                  <div className="mt-6 bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-200 mb-4">Borrowing Terms</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Max LTV Ratio</span>
                        <span className="text-white font-medium">
                          {creditAssessment?.creditScoreTier === 'A' ? '140%' : 
                           creditAssessment?.creditScoreTier === 'B' ? '125%' : 
                           creditAssessment?.creditScoreTier === 'C' ? '110%' : '80%'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Interest Rate</span>
                        <span className="text-white font-medium">
                          {creditAssessment?.creditScoreTier === 'A' ? '5.5%' : 
                           creditAssessment?.creditScoreTier === 'B' ? '8.0%' : 
                           creditAssessment?.creditScoreTier === 'C' ? '12.0%' : '15.0%'} APR
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Loan Duration</span>
                        <span className="text-white font-medium">30 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lend Tab */}
            {activeTab === 'lend' && (
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">Lender Pools</h2>
                  <p className="text-gray-400">
                    Contribute to risk-tiered pools and earn yield from borrower interest payments
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockLenderPools.map((pool) => (
                    <LenderPoolCard key={pool.poolId} pool={pool} />
                  ))}
                </div>
                <div className="mt-8 bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                    <CurrencyDollarIcon className="w-6 h-6 text-green-400" />
                    Your Lending Portfolio
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-900 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">Total Contributed</div>
                      <div className="text-2xl font-bold text-white">$0</div>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">Total Earned</div>
                      <div className="text-2xl font-bold text-green-400">$0</div>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">Average APY</div>
                      <div className="text-2xl font-bold text-blue-400">0%</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              Built on Monad Testnet • High-performance EVM
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Documentation</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
