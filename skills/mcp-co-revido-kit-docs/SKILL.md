# Revido Kit Documentation

Read only docs for @revido/kit, Revido's open source React design system. No account needed.

Hosted MCP server `https://kit.revido.co/mcp`, listed in the official MCP registry as `co.revido.kit/docs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Revido Kit components** (`developer.docs_list_kit_components.get`): List all public @revido/kit components with their slug, name, category, beta status, and concise summary. Optionally filter by category or keyword query.
- **Search Revido Kit documentation** (`developer.docs_search_kit_docs.search`): Search @revido/kit components and summaries by keyword to find the right component slug before calling get_kit_component.
- **Get Revido Kit llms.txt index** (`developer.docs_get_kit_llms_txt.get`): Return the full @revido/kit llms.txt guide including installation rules, font loading, localization guidance, and the complete component catalog.
