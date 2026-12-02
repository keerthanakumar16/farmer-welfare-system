import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BrowserProvider } from 'ethers'

const WalletContext = createContext(null)

export function WalletProvider({ children }) {
  const [account, setAccount] = useState('')
  const [chainId, setChainId] = useState('')
  const [walletError, setWalletError] = useState('')

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setWalletError('No browser wallet found. Install MetaMask to connect.')
      return
    }
    try {
      const provider = new BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      const network = await provider.getNetwork()
      setAccount(accounts[0] || '')
      setChainId(network.chainId.toString())
      setWalletError('')
    } catch (error) {
      setWalletError(error?.message || 'Wallet connection was not completed.')
    }
  }, [])

  useEffect(() => {
    if (!window.ethereum) return undefined
    const handleAccounts = (accounts) => setAccount(accounts[0] || '')
    const handleChain = (id) => setChainId(BigInt(id).toString())
    window.ethereum.on('accountsChanged', handleAccounts)
    window.ethereum.on('chainChanged', handleChain)
    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccounts)
      window.ethereum.removeListener('chainChanged', handleChain)
    }
  }, [])

  const value = useMemo(() => ({ account, chainId, walletError, connect }), [account, chainId, walletError, connect])
  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (!context) throw new Error('useWallet must be used within WalletProvider')
  return context
}
