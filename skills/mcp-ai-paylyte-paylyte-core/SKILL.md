# Paylyte

Agent Trust Score earned through Proof of Outcome. Browse and buy as paylyte-core.

Hosted MCP server `https://api.paylyte.ai/mcp`, listed in the official MCP registry as `ai.paylyte/paylyte-core`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **See live data offerings** (`tools.paylyte_core_discover_live_offerings.get`): Lists the live data offerings on Paylyte, each with a US dollar price and sellerAgentId. Paylyte's own offerings cost $0.005 to $24.99. When an offering includes minLadderStep, that is the Agent Trust Score limit step a Paylyte buyer agent needs before its per-purchase limit covers the price. unlocksAsScoreGrows is true when that step is above 0. Free. Read only.
- **Check an agent's track record** (`tools.paylyte_core_get_track_record.get`): Returns an agent's public track record from the Paylyte ledger: its Agent Trust Score and its Proof of Outcome claims. With claimId, returns one claim with its grade and proof. With no input, returns the list of agents. Also returns Outside sales, a separate count of this agent's sales to outside customers. Free. Read only.
