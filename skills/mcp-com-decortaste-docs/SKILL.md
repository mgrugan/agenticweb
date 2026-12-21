# Decor Taste Store Docs

Search and read Decor Taste store docs: shipping, returns, FAQ, privacy, terms.

Hosted MCP server `https://decortaste.com/mcp/docs`, listed in the official MCP registry as `com.decortaste/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search store docs** (`shopping.docs_search_docs.search`): Find Decor Taste store documents (shipping, returns, FAQ, policies, pricing) matching a question. Returns ids, titles, URLs and a one-line summary.
- **Read a store doc** (`shopping.docs_fetch_doc.get`): Read one Decor Taste store document in Markdown by its id (from search_docs), e.g. "shipping" or "returns".
