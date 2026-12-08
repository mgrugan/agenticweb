# Australia Wide First Aid docs

Search and read Australia Wide First Aid's developer docs, policies and first aid library.

Hosted MCP server `https://www.australiawidefirstaid.com/mcp/docs`, listed in the official MCP registry as `com.australiawidefirstaid/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the docs** (`search.docs_search_docs.search`): Search Australia Wide First Aid's documentation by keyword: the developer portal, agent guide, auth.md, llms.txt files, pricing, corporate, about, privacy and terms pages, and the first aid library's article and glossary titles and summaries. Returns up to five sections, best first, each with its heading, document name, page URL and text; empty when nothing matches. Use get_doc for a whole document.
