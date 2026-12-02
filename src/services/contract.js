
import { ethers } from "ethers";

// Connect to MetaMask
export async function connectWallet() {
  if (!window.ethereum) {
    alert("Please install MetaMask!");
    return null;
  }

  try {
    const provider = new ethers.BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();

    const address = await signer.getAddress();

    return {
      provider,
      signer,
      address
    };
  } catch (error) {
    console.error("Wallet connection failed:", error);
    alert("Wallet connection failed.");
    return null;
  }
}
