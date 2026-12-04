# com.politicalcomms/docs

Political Comms documentation MCP server: search docs, query the docs filesystem. No auth.

Hosted MCP server `https://docs.politicalcomms.com/mcp`, listed in the official MCP registry as `com.politicalcomms/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search documentation** (`search.docs_search_political_comms.search`): Search across the Political Comms knowledge base to find relevant information, code examples, API references, and guides. Use this tool when you need to answer questions about Political Comms, find specific documentation, understand how features work, or locate implementation details. The search returns contextual content with titles and direct links to the documentation pages. If you need the full content of a specific page, use the query_docs_filesystem tool to `head` or `cat` the page path (append `.mdx` to the path returned from search — e.g. a result at `/some/page` is read with `head -20
