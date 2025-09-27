'use client'

import { PublicKey } from '@solana/web3.js'
import { useState } from 'react'
import { ExplorerLink } from '../cluster/cluster-ui'
import { useJournalEntryProgram, useJournalEntryProgramAccount } from './journal-data-access'
import { ellipsify } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { useWallet } from '@solana/wallet-adapter-react'
import {
  PlusCircle,
  BookOpen,
  Edit3,
  Trash2,
  Loader2,
  AlertCircle,
  ExternalLink,
  Calendar,
  User
} from 'lucide-react'

export function JournalCreate() {
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const { createEntry } = useJournalEntryProgram()
  const { publicKey } = useWallet()
  const isFormValid = title.trim() !== "" && message.trim() !== "" && publicKey;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      try {
        await createEntry.mutateAsync({ title, message, owner: publicKey as PublicKey });
        setTitle("");
        setMessage("");
      } catch (error) {
        console.error('Error creating entry:', error);
      }
    }
  };

  if (!publicKey) {
    return (
      <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 px-6 py-4 rounded-lg flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        <span className="font-medium">Please connect your wallet to create a journal entry.</span>
      </div>
    );
  }

  return (
    <Card className="border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors duration-300 bg-white dark:bg-slate-900 shadow-lg hover:shadow-xl">
      <CardHeader className="text-center pb-6">
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800">
            <PlusCircle className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        <CardTitle className="text-3xl font-bold text-slate-900 dark:text-white">
          Create New Entry
        </CardTitle>
        <CardDescription className="text-lg text-slate-600 dark:text-slate-300 mt-3">
          Write your thoughts and store them permanently on the{' '}
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            Solana blockchain
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Title
            </Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter a meaningful title for your entry..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
              maxLength={100}
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {title.length}/100 characters
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Message
            </Label>
            <Textarea
              id="message"
              placeholder="Share your thoughts, experiences, or ideas..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[120px] resize-none border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
              maxLength={500}
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {message.length}/500 characters
            </p>
          </div>

          <Button
            type="submit"
            disabled={createEntry.isPending || !isFormValid}
            className="w-full h-11 text-base font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
            size="lg"
          >
            {createEntry.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating Entry...
              </>
            ) : (
              <>
                <BookOpen className="w-4 h-4 mr-2" />
                Create Entry
              </>
            )}
          </Button>

          {createEntry.isError && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Error creating entry</p>
                <p className="text-sm mt-1">{createEntry.error?.message || 'Please try again'}</p>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}

export function JournalList() {
  const { accounts, getProgramAccount } = useJournalEntryProgram()

  if (getProgramAccount.isLoading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 dark:text-indigo-400" />
          <p className="text-slate-600 dark:text-slate-300 font-medium">Loading journal entries...</p>
        </div>
      </div>
    )
  }

  if (!getProgramAccount.data?.value) {
    return (
      <div className="text-center py-16">
        <Card className="max-w-md mx-auto border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
          <CardContent className="pt-8">
            <div className="flex justify-center mb-6">
              <AlertCircle className="w-12 h-12 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-amber-800 dark:text-amber-200 mb-3">Program Not Found</h3>
            <p className="text-amber-700 dark:text-amber-300 text-sm leading-relaxed">
              Program account not found. Make sure you have deployed the program and are on the correct cluster.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Your Journal Entries
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          {accounts.isLoading ? (
            <span className="text-indigo-600 dark:text-indigo-400 font-medium">Loading entries...</span>
          ) : accounts.data?.length ? (
            <>
              <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">
                {accounts.data.length}
              </span>
              <span className="ml-2">
                {accounts.data.length === 1 ? 'entry' : 'entries'} stored on-chain
              </span>
            </>
          ) : (
            'No entries found yet'
          )}
        </p>
      </div>

      {accounts.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse bg-slate-50 dark:bg-slate-800">
              <CardHeader>
                <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
                  <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded mt-6"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : accounts.data?.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.data?.map((account) => (
            <JournalCard key={account.publicKey.toString()} account={account.publicKey} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="max-w-lg mx-auto">
            <div className="flex justify-center mb-8">
              <div className="p-8 rounded-full bg-slate-100 dark:bg-slate-800">
                <BookOpen className="w-16 h-16 text-slate-400 dark:text-slate-500" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              No Journal Entries Yet
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              Start your blockchain journal journey by creating your first entry above.
              <span className="block mt-2 text-indigo-600 dark:text-indigo-400 font-medium">
                Your thoughts will live forever on Solana.
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function JournalCard({ account }: { account: PublicKey }) {
  const { accountQuery, deleteEntry, updateEntry } = useJournalEntryProgramAccount({
    account,
  })

  const { publicKey } = useWallet()

  const [message, setMessage] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const title = accountQuery?.data?.title || "";

  const isFormValid = message.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid && publicKey) {
      try {
        await updateEntry.mutateAsync({ title, message, owner: publicKey as PublicKey });
        setMessage("");
        setIsEditing(false);
      } catch (error) {
        console.error('Error updating entry:', error);
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      try {
        await deleteEntry.mutateAsync(title);
      } catch (error) {
        console.error('Error deleting entry:', error);
      }
    }
  };

  if (!publicKey) {
    return (
      <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
        <CardContent className="pt-8 text-center">
          <AlertCircle className="w-8 h-8 text-amber-600 dark:text-amber-400 mx-auto mb-4" />
          <p className="text-amber-800 dark:text-amber-200 font-medium">
            Please connect your wallet to interact with this entry.
          </p>
        </CardContent>
      </Card>
    )
  }

  if (accountQuery.isLoading) {
    return (
      <Card className="animate-pulse bg-slate-50 dark:bg-slate-800">
        <CardHeader>
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded mt-6"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-600 gap-2">
      <CardHeader className="pb-0 w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex-1 w-full">
            <div className="flex w-full items-center justify-between mb-3">
              <CardTitle className="text-xl leading-tight text-slate-900 dark:text-white">
                {accountQuery.data?.title || 'Untitled Entry'}
              </CardTitle>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  disabled={updateEntry.isPending || deleteEntry.isPending}
                  className="h-9 w-9 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Edit3 className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDelete}
                  disabled={deleteEntry.isPending || updateEntry.isPending}
                  className="h-9 w-9 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  {deleteEntry.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
            <CardDescription className="text-sm">
              <div className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg border">
                <User className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <ExplorerLink
                  path={`account/${account}`}
                  label={ellipsify(account.toString())}
                  className="text-xs hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-mono"
                />
              </div>
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Current Message Display */}
          <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 border">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {accountQuery.data?.message || 'No message content'}
            </p>
          </div>

          {/* Edit Form */}
          {isEditing && (
            <div className="border-t pt-4 space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-600">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor={`message-${account.toString()}`} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Update Message
                    </Label>
                    <Textarea
                      id={`message-${account.toString()}`}
                      placeholder="Enter updated message..."
                      value={message}
                      disabled={updateEntry.isPending || deleteEntry.isPending}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-[80px] text-sm mt-2 border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                      maxLength={500}
                    />
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {message.length}/500 characters
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={updateEntry.isPending || !isFormValid || deleteEntry.isPending}
                      size="sm"
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      {updateEntry.isPending ? (
                        <>
                          <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <Edit3 className="w-3 h-3 mr-2" />
                          Update
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsEditing(false);
                        setMessage("");
                      }}
                      disabled={updateEntry.isPending}
                      className="px-4 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Error Messages */}
          {deleteEntry.isError && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg text-sm">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Error deleting entry</p>
                  <p className="mt-1">{deleteEntry.error?.message || 'Please try again'}</p>
                </div>
              </div>
            </div>
          )}

          {updateEntry.isError && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg text-sm">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Error updating entry</p>
                  <p className="mt-1">{updateEntry.error?.message || 'Please try again'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

