# bitHuman docs

The bitHuman docs over MCP: two read-only tools, search and fetch; it needs no account and no key.

Hosted MCP server `https://docs.bithuman.ai/docs-mcp`, listed in the official MCP registry as `ai.bithuman/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the bitHuman docs** (`search.docs_search.search`): Search docs.bithuman.ai (bitHuman real-time avatar SDKs, the REST API, deployment options, models, pricing). Returns JSON {results: [{id, title, url, section, text}]}, most relevant first (default 8, at most 20); `text` is a short snippet, so pass the `id` to `fetch` for the whole page. Example: {"query": "create an agent and poll status", "section": "API reference"}. An empty query is an error; no match returns an empty list (try fewer or other words, or drop `section`). The REST contract as OpenAPI 3.1 JSON: https://docs.bithuman.ai/openapi.json.
