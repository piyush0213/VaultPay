// hooks/useChainInfo.ts

import { useEffect, useState } from 'react'
import { supportedChains } from '@/components/ChainSelector'

export const useChainInfo = () => {
  const [currentChainId, setCurrentChainId] = useState<number | null>(null)

  useEffect(() => {
    const getChainId = async () => {
      const ethereum = window.ethereum as (typeof window.ethereum & { request?: (args: { method: string; params?: unknown[] | unknown }) => Promise<unknown>; on?: (...args: unknown[]) => void; removeListener?: (...args: unknown[]) => void }) | undefined
      if (ethereum && ethereum.request) {
        try {
          const chainId = await ethereum.request({ method: 'eth_chainId' }) as string
          setCurrentChainId(parseInt(chainId, 16))
        } catch (error) {
          console.error('Error getting chain ID:', error)
        }
      }
    }

    getChainId()

    if (window.ethereum) {
      const ethereum = window.ethereum as (typeof window.ethereum & { on?: (event: string, cb: (chainId: string) => void) => void })
      ethereum.on?.('chainChanged', (chainId: string) => {
        setCurrentChainId(parseInt(chainId, 16))
      })
    }

    return () => {
      if (window.ethereum) {
        const ethereum = window.ethereum as (typeof window.ethereum & { removeListener?: (event: string, cb: (chainId: string) => void) => void })
        // note: we pass a noop that matches signature; removeListener optional chained
        ethereum.removeListener?.('chainChanged', (() => {}) as (chainId: string) => void)
      }
    }
  }, [])

  const currentChain = supportedChains.find(c => c.id === currentChainId) || supportedChains[0]

  return {
    currentChain,
    chainId: currentChainId
  }
}

export type { ChainInfo } from '@/components/ChainSelector'