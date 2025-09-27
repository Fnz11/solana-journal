import React from 'react'
import { BookOpen, Github, ExternalLink } from 'lucide-react'

export function AppFooter() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-3">
          {/* Logo and Description */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-slate-900 dark:text-white">Solana Journal</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Decentralized thoughts on blockchain</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            <a
              className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              href="https://github.com/solana-developers/create-solana-dapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-600"></div>
            
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Built with create-solana-dapp
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className=" border-t border-slate-200 dark:border-slate-700 py-2">
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} ysfik. Your thoughts, forever on-chain.
          </p>
        </div>
      </div>
    </footer>
  )
}
