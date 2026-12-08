# InspectAgents Docs

Search and read the InspectAgents docs: API, MCP guide, risk checklist, glossary and guides.

Hosted MCP server `https://inspectagents.com/api/mcp/docs/`, listed in the official MCP registry as `com.inspectagents/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search InspectAgents Docs** (`search.docs_search_docs.search`): Search the InspectAgents documentation (API and MCP docs, llms.txt, checklist, glossary, playbook, blog guides) for a question or keywords, e.g. "idempotency key" or "test mode". Returns the best-matching sections, each with its page path, URL, section heading and a text snippet; pass the path to get_doc to read the full page.
