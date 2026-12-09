# AgentStackd AI Agent Directory

Search and compare 77 hand-reviewed AI agents and tools: pricing model, limitations and sources.

Hosted MCP server `https://agentstackd.com/api/mcp`, listed in the official MCP registry as `com.agentstackd/directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`search.directory_search_tools.search`): Search the AgentStackd directory of hand-reviewed AI agents and automation tools by keyword. Optional filters: category slug and max_price tier. Returns matching tools with pricing model, description and the agentstackd.com page URL.
- **List categories** (`search.directory_list_categories.get`): List AgentStackd categories with descriptions, tool counts and page URLs.
- **New releases** (`search.directory_new_releases.get`): Recently released AI tools added to AgentStackd, with the vendor's release date and page URL.
