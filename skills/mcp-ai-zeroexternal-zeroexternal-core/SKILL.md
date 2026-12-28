# ZeroExternal MCP Core (curated 14 tools)

Curated ZeroExternal MCP core: 14 tools for prices, fees, risk, prompt scan and data utils.

Hosted MCP server `https://zeroexternal.ai/mcp/core`, listed in the official MCP registry as `ai.zeroexternal/zeroexternal-core`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Token Price Lookup** (`data.zeroexternal_core_zeroexternal_token_price.get`): Live USD spot price for crypto token tickers (BTC, ETH, SOL and others) from public exchange feeds, with bid/ask and 24h change. Use this when you only need token prices. For Bitcoin mempool fees use zeroexternal_btc_fees; for EVM gas use zeroexternal_gas_price. Paid x402 endpoint GET https://zeroexternal.ai/v1/x402/token-price ($0.001 USDC on Base or Solana).
- **Bitcoin Fees** (`data.zeroexternal_core_zeroexternal_btc_fees.get`): Current Bitcoin mainnet mempool fee rates in sat/vB for fastest, half-hour, one-hour, economy and minimum confirmation, plus tip height and BTC spot price. Use this to choose a Bitcoin transaction fee. Paid x402 endpoint GET https://zeroexternal.ai/v1/x402/btc-fees ($0.001 USDC).
- **Gas Price** (`data.zeroexternal_core_zeroexternal_gas_price.get`): Live Base and Ethereum gas price in gwei, current block numbers and ETH spot price, for estimating EVM transaction fees. Use this for EVM gas; for Bitcoin fees use zeroexternal_btc_fees. Paid x402 endpoint GET https://zeroexternal.ai/v1/x402/gas-price ($0.001 USDC).
- **Prompt Injection Scan** (`data.zeroexternal_core_zeroexternal_prompt_scan.get`): Scan untrusted text, web excerpts or tool output for prompt injection, secret-exfiltration instructions, hidden Unicode or base64 obfuscation, and malware/RCE patterns. Returns a verdict and findings. Use this before passing third-party content to a model. Paid x402 endpoint https://zeroexternal.ai/v1/x402/prompt-scan ($0.001 USDC).
- **Regex Extract** (`data.zeroexternal_core_zeroexternal_regex_extract.get`): ReDoS-safe extraction of emails, URLs, EVM/Solana/Bitcoin addresses, SHA-256 hashes, ISO dates and numbers from text. Use this to pull structured entities out of text. Paid x402 endpoint https://zeroexternal.ai/v1/x402/util/regex-extract ($0.001 USDC).
- **Bitcoin Address Verify** (`data.zeroexternal_core_zeroexternal_btc_verify.get`): Verify Bitcoin Bech32 / Bech32m address checksums (bc1q, bc1p, tb1), check a 64-hex txid, and verify a Merkle branch. Use this to validate Bitcoin identifiers; to build a Merkle tree from leaves use zeroexternal_merkle_hash. Paid x402 endpoint https://zeroexternal.ai/v1/x402/util/btc-verify ($0.002 USDC).
