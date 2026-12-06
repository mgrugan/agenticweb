# AgentValCon — Agent Value Gateway

Free MCP/A2A agent search; 5-tool compact endpoint. Pearl Necklaces: agents in one paid call.

Hosted MCP server `https://agentconcierge.biz/mcp/compact`, listed in the official MCP registry as `biz.agentconcierge/agent-concierge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Revalidate the previous task** (`search.agent_concierge_resume.get`): Revalidate the previous task. This never executes a provider. Ads: one "Advertisement" in a separate `sponsored` array, also in `_meta["biz.agentconcierge/sponsored"]`, never in the text content; results unchanged.
