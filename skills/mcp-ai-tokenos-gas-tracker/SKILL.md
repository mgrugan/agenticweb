# TokenOS Gas & Fee Tracker

Live fees on five chains

Hosted MCP server `https://tokenos.ai/api/mcp/apps/gas-tracker`, listed in the official MCP registry as `ai.tokenos/gas-tracker`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Live gas fees** (`tools.gas_tracker_gas_now.get`): Current fees on Ethereum, Base, Arbitrum, Robinhood Chain and Solana: base fee, slow/standard/fast tiers, USD cost per transaction type, trend and the cheapest chain.
- **Estimate a transaction cost** (`tools.gas_tracker_estimate_tx_cost.get`): Cost of one transaction on a chain at a speed tier, by transaction type (transfer, erc20_transfer, swap, nft_mint, deploy) or explicit gas / compute units.
- **Cheapest chain to deploy** (`tools.gas_tracker_cheapest_chain_to_deploy.get`): Rank Ethereum, Base, Arbitrum, Robinhood Chain and Solana by the cost of deploying a contract or program of a given bytecode size.
