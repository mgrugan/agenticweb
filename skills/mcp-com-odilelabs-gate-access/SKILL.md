# Odile Machine Access

Find APIs and phone lines AI agents may call, with per-call prices, and connect to them.

Hosted MCP server `https://gate.odilelabs.com/mcp/access`, listed in the official MCP registry as `com.odilelabs/gate-access`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Machine Access contracts** (`search.gate_access_gate_search_access.search`): Search APIs listed in Odile Machine Access. Each is a domain-verified access contract: the calls an AI agent may make, the owner's price for each in credits (1 credit = USD 0.10; 0 is free), rate and daily limits, and a connect URL. Read-only; connecting is an HTTP POST to the connect URL.
