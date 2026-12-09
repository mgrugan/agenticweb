# Go4pp RLA

Read the official RLA ledger and check Go4pp resource and quote availability.

Hosted MCP server `https://go4pp.com/rede/mcp`, listed in the official MCP registry as `com.go4pp/official`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **go4pp_estado_da_rede** (`tools.official_go4pp_estado_da_rede.get`): Read official RLA network height, validators, supply, and provider gateway status.
- **go4pp_listar_recursos** (`tools.official_go4pp_listar_recursos.get`): List public resource offers, including the status of the official provider gateway.
- **go4pp_criptografia_pqc** (`tools.official_go4pp_criptografia_pqc.get`): Read the official rla-mainnet-1 cryptographic inventory, post-quantum hybrid attestation public key (Ed25519 + ML-DSA-65), transport PQC, RLAENC2 backups, and Protocol 9 readiness.
- **go4pp_atestado_pqc** (`tools.official_go4pp_atestado_pqc.get`): Fetch a live post-quantum signed state attestation (Ed25519 + ML-DSA-65) containing height, CometBFT app_hash, validators count, and genesis SHA-256.
- **go4pp_boas_vindas_pioneiros** (`tools.official_go4pp_boas_vindas_pioneiros.get`): Check live status of the First 10,000 Pioneers Welcome Bonus (100 RLA upon installing and connecting to rla-mainnet-1): remaining slots, pool balance, PoW bits, and claim command.
- **go4pp_social_estado** (`tools.official_go4pp_social_estado.get`): Status of the decentralized Go4pp Social & Video hub: published items, videos, SHA-256 content chunks, community replicas and PQC-signed micropayment settlement batches.
