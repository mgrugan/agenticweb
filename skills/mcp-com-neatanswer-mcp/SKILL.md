# NeatAnswer

Official U.S. figures (IRS, SSA, Medicare) with sources, plus exact calculators. No key needed.

Hosted MCP server `https://neatanswer.com/mcp`, listed in the official MCP registry as `com.neatanswer/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_facts** (`tools.mcp_search_facts.search`): Search current official U.S. figures (tax limits, Social Security, Medicare, postage, poverty guidelines). Returns answers with official source links.
- **list_facts** (`tools.mcp_list_facts.get`): List all available official figures. Optional category: retirement, tax, social-security, health, everyday.
