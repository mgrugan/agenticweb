# Newsmesis Docs

Documentation for the Newsmesis agent API: endpoints, MCP tools, authentication and rate limits.

Hosted MCP server `https://newsmesis.com/docs/mcp`, listed in the official MCP registry as `com.newsmesis/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Newsmesis documentation** (`developer.docs_search_docs.search`): Search the Newsmesis developer and policy documentation by keyword. Returns up to `limit` documents (id, title, canonical url, one-line summary and a snippet around the match) plus the total number of matches. Every term must appear in a document; title matches rank first. Use it to find how to call an interface ("/ask pagination", "rate limit", "OAuth token"), or how the newsroom verifies and corrects stories; then call read_doc with a result's id for the full text. For news stories use the product MCP server at /mcp instead.
- **List Newsmesis documents** (`developer.docs_list_docs.get`): List every document this server holds (id, title, canonical url, summary). The catalogue is small and fixed: developer interfaces, OpenAPI, agent skills, authentication, how Newsmesis verifies stories, editorial standards, the corrections policy and about. Use it to browse before search_docs, or to learn which ids read_doc accepts.
