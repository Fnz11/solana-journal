'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { WalletButton } from '../solana/solana-provider'
import { ExplorerLink } from '../cluster/cluster-ui'
import { useJournalEntryProgram } from './journal-data-access'
import { JournalCreate, JournalList } from './journal-ui'
import { ellipsify } from '@/lib/utils'
import { BookOpen, Wallet } from 'lucide-react'

export default function JournalFeature() {
  const { publicKey } = useWallet()
  const { programId } = useJournalEntryProgram()

  return publicKey ? (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Subtle background element */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header Section */}
      <div className="relative border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800">
                <BookOpen className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
              Solana Journal
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Create, update, and manage your personal journal entries on the Solana blockchain.
              <span className="block mt-2 text-lg text-slate-500 dark:text-slate-400">Your thoughts, securely stored on-chain forever.</span>
            </p>
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="font-medium">Program ID:</span>
                <ExplorerLink 
                  path={`account/${programId}`} 
                  label={ellipsify(programId.toString())}
                  className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Create Entry Section */}
          <div className="max-w-2xl mx-auto">
            <JournalCreate />
          </div>

          {/* Entries List */}
          <div>
            <JournalList />
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center">
      {/* Subtle background element */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-md mx-auto px-4 text-center relative">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl rounded-2xl p-10 hover:shadow-2xl transition-all duration-300">
          <div className="flex justify-center mb-8">
            <div className="p-6 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800">
              <Wallet className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Connect Your Wallet
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg leading-relaxed">
            Connect your Solana wallet to start creating and managing your on-chain journal entries.
          </p>
          <WalletButton />
        </div>
      </div>
    </div>
  )
}
