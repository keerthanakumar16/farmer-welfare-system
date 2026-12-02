import { BrowserProvider } from 'ethers'

export async function getWalletProvider() {
  if (!window.ethereum) throw new Error('A browser wallet such as MetaMask is required.')
  return new BrowserProvider(window.ethereum)
}

export async function getSigner() {
  const provider = await getWalletProvider()
  await provider.send('eth_requestAccounts', [])
  return provider.getSigner()
}
