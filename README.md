# FieldFund — Farmer Welfare Portal

A responsive React dashboard for managing farmer profiles, welfare schemes, verification, and transparent fund distributions. The UI uses sample data for exploration and includes an optional Ethereum wallet/contract integration.

## Run locally

1. Install [Node.js](https://nodejs.org/) (18 or newer).
2. In the VS Code terminal, from this project folder run:

   ```sh
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite. Sign in with any valid email address to explore the demo.

## Wallet and contract

The dashboard works without a wallet. For on-chain fund distributions:

1. Deploy `contracts/FarmerWelfareFundSystem.sol` to a test network.
2. Register eligible farmer wallet addresses and deposit native currency into the contract.
3. Copy `.env.example` to `.env` and set `VITE_CONTRACT_ADDRESS` to the deployed address.
4. Connect a browser wallet on the same network and use **Fund distribution**. The form accepts ETH and converts it to wei for the contract.

The contract distributes native network currency (ETH on Ethereum networks), not rupees. Demo transaction records elsewhere in the UI are sample rupee-denominated data and are not connected to the contract. Never use real funds with an unreviewed deployment.

## Project layout

- `src/components/` — shared navigation, stat cards, footer, and route guard
- `src/context/` — browser-session demo authentication and wallet state
- `src/pages/` — login, overview, farmer, scheme, verification, and transaction screens
- `src/services/` — sample farmer data and wallet/contract helpers
- `contracts/` — Solidity fund distribution contract

## Notes

- Sign-in is a local demo flow, not production authentication.
- Farmer and transaction records are sample data stored in the frontend.
- Set `VITE_CONTRACT_ADDRESS` only for a contract that has been deployed and reviewed.
