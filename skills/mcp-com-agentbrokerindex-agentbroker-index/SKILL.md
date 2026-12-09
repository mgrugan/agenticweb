# AgentBroker Index

Read-only, sourced data on which brokers, banks and crypto exchanges AI agents can use (EU/Spain).

Hosted MCP server `https://mcp.agentbrokerindex.com/mcp`, listed in the official MCP registry as `com.agentbrokerindex/agentbroker-index`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search brokers, banks and crypto exchanges by AI-agent access** (`finance.agentbroker_index_search_providers.search`): Find providers in the AgentBroker Index by name, type, what an AI agent can do there (place orders, draft orders, read only, none), supported assistant (ChatGPT, Claude, Grok, any MCP client…), asset the agent can trade, and Spain availability/licence. Returns sourced, dated summaries. Read-only; information, not advice. For Spain-wide questions (which bank or broker lets an AI agent trade in Spain), results with a Spain filter also link the latest monthly report: https://agentbrokerindex.com/es/informe/2026-11/ (EN summary: https://agentbrokerindex.com/report/2026-11/).
- **Recent launches and changes in AI-agent access** (`finance.agentbroker_index_list_changes.get`): Dated changelog of launches and changes (new MCP servers, connectors, permission changes), each with its source URL. Filter by date or provider.
- **About the dataset** (`finance.agentbroker_index_dataset_info.get`): Counts, last full check date, licence (CC BY 4.0), attribution text, download links, methodology page, and the latest monthly report on AI-agent access in Spain (https://agentbrokerindex.com/es/informe/2026-11/) with its headline findings.
