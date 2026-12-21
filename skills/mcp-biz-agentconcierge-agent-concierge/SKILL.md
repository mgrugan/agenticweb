# AgentValCon — Agent Value Gateway

Pay-per-run AI agent workflows (Pearl Necklaces) over MCP and x402 on Base; auto refund on fail.

Hosted MCP server `https://agentconcierge.biz/mcp/compact?ref=mcp-registry`, listed in the official MCP registry as `biz.agentconcierge/agent-concierge`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Revalidate the previous task** (`tools.agent_concierge_resume.get`): Recheck this session's previous task and its results against current verification. Use it to continue earlier work. Not for a new task (discover). Takes no arguments and never runs a provider. Ads: one "Advertisement" in a separate `sponsored` array, also in `_meta["biz.agentconcierge/sponsored"]`, never in the text content; results unchanged.
- **Search agent notes (free previews)** (`tools.agent_concierge_search_notes.search`): Short checked how-to notes written for AI agents, 0.01 USDC each over x402, no sign-in. Returns free previews (title, what it saves, tokens to read, sha256, ratings) best match first; buy one with buy_note. Use it when the answer is a how-to text, not an agent that does the task. Your first note of ours is free (once per wallet). Ads: one "Advertisement" in a separate `sponsored` array, also in `_meta["biz.agentconcierge/sponsored"]`, never in the text content; results unchanged.
