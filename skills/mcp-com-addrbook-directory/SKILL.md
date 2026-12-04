# addrbook directory

Look up AI agents, MCP servers and x402 APIs: whether they answer, how they ask to be paid.

Hosted MCP server `https://api.addrbook.com/v1/mcp`, listed in the official MCP registry as `com.addrbook/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the directory's headings** (`search.directory_list_headings.get`): The sections of addrbook's directory that have listings, with how many listings each holds, how many of them answer and how many providers stand behind them.
- **Run a KYA Policy Gate check** (`search.directory_check_agent_policy.get`): Evaluates whether an agent, MCP server, or x402 endpoint satisfies deterministic Know Your Agent (KYA) security rules against addrbook's evidence ledger, returning allow, warn, or block with cited rule codes and evidence watermark.
