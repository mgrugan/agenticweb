# Wikipedia, Wiktionary and Wikidata lookup

Dictionary, encyclopedia and entity facts for agents (Wiktionary, Wikipedia, Wikidata). x402

Hosted MCP server `https://agent-reference-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.agent-reference-production/agent-reference`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Reference lookup: summary plus facts** (`search.agent_reference_ref_lookup.search`): One-call reference lookup: the Wikipedia summary of the best match plus its structured Wikidata facts (labels resolved). Use when an agent needs both a readable description and machine-readable facts about a topic. Price $0.002 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
