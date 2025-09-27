'use client'

import { getCrudProgram, getCrudProgramId } from '@project/anchor'
import { useConnection } from '@solana/wallet-adapter-react'
import { Cluster, PublicKey } from '@solana/web3.js'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useCluster } from '../cluster/cluster-data-access'
import { useAnchorProvider } from '../solana/solana-provider'
import { useTransactionToast } from '../use-transaction-toast'
import { toast } from 'sonner'

export function useJournalEntryProgram() {
  const { connection } = useConnection()
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const provider = useAnchorProvider()
  const programId = useMemo(() => getCrudProgramId(cluster.network as Cluster), [cluster])
  const program = useMemo(() => getCrudProgram(provider, programId), [provider, programId])

  const accounts = useQuery({
    queryKey: ['journal', 'all', { cluster }],
    queryFn: () => program.account.journalEntryState.all(),
  })

  const getProgramAccount = useQuery({
    queryKey: ['get-program-account', { cluster }],
    queryFn: () => connection.getParsedAccountInfo(programId),
  })

  const createEntry = useMutation({
    mutationKey: ['journalEntry', 'create', { cluster }],
    mutationFn: async ({ title, message, owner }: {
      title: string
      message: string
      owner: PublicKey
    }) => {

      console.warn("BALALLAAA☑️☑️☑️", { title, message, owner, program })
      return await program.methods.createJournalEntry(title, message).rpc()
    },
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
    },
    onError: (err) => {
      console.log('Error creating journal entry:', err)
      toast.error('Failed to create journal entry')
    },
  })

  return {
    program,
    programId,
    accounts,
    getProgramAccount,
    createEntry,
  }
}

export function useJournalEntryProgramAccount({ account }: { account: PublicKey }) {
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const { program, accounts } = useJournalEntryProgram()

  const accountQuery = useQuery({
    queryKey: ['journalEntry', 'fetch', { cluster, account }],
    queryFn: () => program.account.journalEntryState.fetch(account),
  })

  const updateEntry = useMutation({
    mutationKey: ['journalEntry', 'update', { cluster }],
    mutationFn: async ({ title, message }: {
      title: string
      message: string
      owner: PublicKey
    }) =>
      await program.methods.updateJournalEntry(title, message).rpc(),
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
      await accountQuery.refetch()
    },
    onError: (err) => {
      console.log('Error updating journal entry:', err)
      toast.error('Failed to update journal entry')
    },
  })

  const deleteEntry = useMutation({
    mutationKey: ['journalEntry', 'delete', { cluster }],
    mutationFn: async (title: string) =>
      await program.methods.deleteJournalEntry(title).rpc(),
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
      await accountQuery.refetch()
    },
    onError: (err) => {
      console.log('Error deleting journal entry:', err)
      toast.error('Failed to delete journal entry')
    },
  })

  return {
    accountQuery,
    updateEntry,
    deleteEntry,
  }
}
