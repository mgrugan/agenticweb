# app.agendaforge/docs

Search and fetch AgendaForge public documentation and marketing content. No authentication needed.

Hosted MCP server `https://mcp.agendaforge.app/mcp/docs`, listed in the official MCP registry as `app.agendaforge/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public docs** (`search.docs_search_docs.search`): Search AgendaForge's public website and documentation (features, pricing, integrations, guides, API and MCP docs) by keyword. Use it to answer product questions or to find a page to read with fetch_doc; it never touches account or private event data. Returns results[] ranked best first with title, description, url, markdownUrl, snippet, and score.
