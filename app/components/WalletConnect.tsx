'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';

export function WalletConnect() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  useEffect(() => {
    if (isConnected && chain?.id !== monadTestnet.id) {
      switchChain({ chainId: monadTestnet.id });
    }
  }, [isConnected, chain, switchChain]);

  if (!isConnected) {
    return (
      <button
        onClick={() => connect({ connector: connectors[0] })}
        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-200"
      >
        <WalletIcon className="w-5 h-5" />
        Connect Wallet
      </button>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300 font-mono">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{chain?.name}</div>
      </div>
      <button
        onClick={() => disconnect()}
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg border border-gray-700 transition-all duration-200"
      >
        <ArrowRightOnRectangleIcon className="w-4 h-4" />
        Disconnect
      </button>
    </div>
  );
}
