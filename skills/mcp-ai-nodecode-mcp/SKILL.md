# Nodecode

Get a Nodecode API key with crypto, check balance, top up and list models for Cyber v1.

Hosted MCP server `https://nodecode.ai/mcp`, listed in the official MCP registry as `ai.nodecode/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List models and live prices** (`finance.mcp_list_models.get`): Every public Nodecode model (Cyber v1 first) with its context, output cap and price per million tokens now, and the links an agent follows to get a key. No key needed.
- **Coins an order takes** (`finance.mcp_list_crypto_coins.get`): The coins a crypto order takes now, with their network, token standard and confirmations, and the order's least and greatest amount. No key needed.
- **Proof-of-work challenge** (`finance.mcp_get_pow_challenge.get`): A fresh proof-of-work challenge for create_crypto_order: find a decimal `nonce` such that SHA-256 of `challenge + ":" + nonce` starts with `difficulty` zero bits (about 2^difficulty hashes). It holds `expires_at` and opens one order. No key needed.
