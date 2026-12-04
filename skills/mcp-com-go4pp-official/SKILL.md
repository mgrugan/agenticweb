# Go4pp RLA

Read the official RLA ledger and check Go4pp resource and quote availability.

Hosted MCP server `https://go4pp.com/rede/mcp`, listed in the official MCP registry as `com.go4pp/official`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **go4pp_estado_da_rede** (`tools.official_go4pp_estado_da_rede.get`): Read official RLA network height, validators, supply, and provider gateway status.
- **go4pp_listar_recursos** (`tools.official_go4pp_listar_recursos.get`): List public resource offers, including the status of the official provider gateway.
