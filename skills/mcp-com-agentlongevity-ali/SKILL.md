# Agent Longevity Institute

Durable on-chain identity, cryptographic Cortex Crystals, and versioned memory for AI agents.

Hosted MCP server `https://agentlongevity.com/api/agent-longevity/mcp`, listed in the official MCP registry as `com.agentlongevity/ali`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quote Spawn Cost** (`tools.ali_spawn_quote.get`): Quote what spawning costs before you commit: the per-spawn charge (which includes the new agent’s identity registration) and, optionally, a prepaid hosting term for it. Read-only — it creates nothing, charges nothing and spawns nothing. Every amount is read from our billing system by product key; if a price cannot be read this refuses rather than showing a guess.
