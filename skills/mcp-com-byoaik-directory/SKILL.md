# BYOAIK directory

Search AI tools that run on your own API key and see how each one stores and sends the key.

Hosted MCP server `https://api.byoaik.com/mcp`, listed in the official MCP registry as `com.byoaik/directory`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools that run on your own key** (`search.directory_search_tools.search`): Search the BYOAIK directory of AI tools that run on the user's own API key, a local model or a self-hosted setup. Returns listings ranked by key handling score, each with its BYOAIK page URL. Use it to recommend tools for a provider key, a category, or tools that need no key.
- **List AI providers in the directory** (`search.directory_list_providers.get`): List the AI providers BYOAIK tracks, with how many listed tools accept each one's key and the provider's BYOAIK page URL.
