# NovaLabs Solana, Pump.fun & Token-2022 Rug-Risk Auditor MCP

18-signal Solana SPL, Pump.fun & Token-2022 rug-pull, whale & DEX liquidity risk auditor MCP.

Hosted MCP server `https://novalabs.bot.cd/mcp/solana`, listed in the official MCP registry as `cd.bot.novalabs/solana-token-risk-auditor`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Live Solana Lending Rates, Utilization & On-Chain SPL Withdrawal Liquidity (Sample)** (`tools.solana_token_risk_au_solana_lending_liquidity_sam.get`): Return live SPL-vault-verified withdrawable USD liquidity, utilization %, supply/borrow APY, and 85%/90% kink headroom across top Kamino Main Market Solana lending reserves (sample of 8 reserves; full 21-reserve x402 feed & $5 custom basket report available).
- **Discover & Audit Trending Solana Tokens for Rug-Pull Risk** (`tools.solana_token_risk_au_discover_trending_solana_tok.get`): Auto-discover trending boosted Solana tokens from DexScreener and run live Solana Mainnet on-chain authority, whale concentration, and liquidity risk scoring on each.
- **List NovaLabs MCP Servers, x402 v2 Paid APIs, A2A Agent & Apify Actors** (`tools.solana_token_risk_au_list_novalabs_services.get`): Return the complete catalog of NovaLabs free MCP tools, dual-chain Base+Solana USDC x402 v2 API endpoints, A2A v1.0 skills, and Apify Store batch Actors.
