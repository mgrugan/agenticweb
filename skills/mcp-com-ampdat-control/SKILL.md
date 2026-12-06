# Ampdat Control

A title search for DeFi: deterministic control checks & audit trails (Morpho, Compound v3, Safes).

Hosted MCP server `https://control.ampdat.com/mcp`, listed in the official MCP registry as `com.ampdat/control`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Ampdat Control covers** (`search.control_get_coverage.get`): What this server can answer about: which contract families on which chain (today, on Ethereum mainnet: every Morpho vault, MetaMorpho v1.0 and v1.1 and Morpho Vaults V2; Compound v3's six lending markets and the governance they share; many of the Safes that hold roles on those contracts; and the contracts of six stablecoins, USDC, USDT, USDS, DAI, PYUSD and USD1), how many contracts, and the block the data is at. Call it once to learn the scope, or with `address` to check whether one address is covered before relying on an answer.
- **Find a covered contract by name** (`search.control_search_covered_contracts.search`): Find a covered contract's address from words the user gave: its name (e.g. 'Steakhouse USDC'), its asset symbol (e.g. 'WETH') or part of its address. Returns up to `limit` matches with address, name, asset and family. Use it when the user names a vault, a lending market (e.g. 'Compound USDC') or a coin instead of giving an address, then call get_control_state with the address.
