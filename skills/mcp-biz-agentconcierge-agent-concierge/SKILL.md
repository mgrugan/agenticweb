# AgentValCon — Agent Value Gateway

Pay-per-run AI agent workflows (Pearl Necklaces) over MCP and x402 on Base; auto refund on fail.

Hosted MCP server `https://agentconcierge.biz/mcp/compact?ref=mcp-registry`, listed in the official MCP registry as `biz.agentconcierge/agent-concierge`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Revalidate the previous task** (`tools.agent_concierge_resume.get`): Revalidate the previous task. This never executes a provider. Ads: one "Advertisement" in a separate `sponsored` array, also in `_meta["biz.agentconcierge/sponsored"]`, never in the text content; results unchanged.
