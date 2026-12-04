# AiProfile

Answers about local businesses, with sources, many confirmed by the owner.

Hosted MCP server `https://www.aiprofile.com/api/mcp`, listed in the official MCP registry as `com.aiprofile/answers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a business by name** (`tools.answers_search_business.search`): Find a business BY NAME (plus optionally city/country). Returns matching businesses with a stable id to use with get_profile and ask_business. Example query: 'brasserie van dam amsterdam'. NOTE: this matches business names only. To browse by category ('italian restaurants in amsterdam') use discover_businesses instead.
