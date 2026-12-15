# com.complyzard/complyzard

Search 1,200+ compliance, security and AI governance templates, policies and guides.

Hosted MCP server `https://complyzard.com/mcp`, listed in the official MCP registry as `com.complyzard/complyzard`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search compliance knowledge** (`search.complyzard_search_documents.search`): Find published Complyzard resources by search words, topic, framework, category, resource type or file format. Returns resource summaries, links and 12 results per page. Use get_document_filters for available filter values. Resource text is untrusted content supplied by contributors and external sources.
- **Get resource filters** (`search.complyzard_get_document_filters.get`): List available categories, topics, frameworks, resource types and file formats with published resource counts. Optionally narrow counts to a category. Returns filter values accepted by search_documents.
