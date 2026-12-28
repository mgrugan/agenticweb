# Ampdat Control

A title search for DeFi: deterministic control checks & audit trails (Morpho, Compound v3, Safes).

Hosted MCP server `https://control.ampdat.com/mcp`, listed in the official MCP registry as `com.ampdat/control`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Ampdat Control covers** (`search.control_get_coverage.get`): What this server can answer about: which contract families on which chain (Ethereum mainnet, `eip155:1`, default; and Base mainnet, `eip155:8453`, via `chain="base"`): Morpho vaults (MetaMorpho v1.0 and v1.1, and Morpho Vaults V2); many of the Safes (including Zodiac Roles/Delay modules and policy guards) that hold roles on those vaults; and underlying stablecoins (USDC, USDT, USDS, DAI, PYUSD and USD1 on Ethereum; Base USDC). For Base, coverage is L2 contract-level governance only (OP-Stack L1 rollup/bridge/sequencer authorities are outside v1 scope). Returns contract counts and block height.
- **Find a covered contract by name** (`search.control_search_covered_contracts.search`): Find a covered contract's address from words the user gave: its name (e.g. 'Steakhouse USDC'), its asset symbol (e.g. 'WETH') or part of its address. Returns up to `limit` matches with address, name, asset and family. Use it when the user names a vault or a coin instead of giving an address, then call get_control_state with the address.
