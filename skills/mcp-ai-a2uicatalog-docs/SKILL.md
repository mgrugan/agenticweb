# A2UI Atomic Catalog docs

Search the A2UI Atomic Catalog's own docs: auth, versioning, pricing, API surface.

Hosted MCP server `https://a2uicatalog.ai/mcp-docs`, listed in the official MCP registry as `ai.a2uicatalog/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_docs** (`shopping.docs_search_docs.search`): Use this to answer a question about the product (auth, versioning, pricing, API surface, runbook catalog) from its own documentation, given a plain-English query. Returns {results}: ranked sections, each with title, section, a text snippet, a score and the real source URL, never fabricated content; empty if nothing matches.
- **list_docs** (`shopping.docs_list_docs.get`): Use this to browse everything the documentation index holds when you have no specific query, or to see what topics exist before searching. Returns the indexed sections as entries of title, section and url, up to max_results.
