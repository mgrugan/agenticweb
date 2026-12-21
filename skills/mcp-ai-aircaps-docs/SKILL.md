# AirCaps AI Docs

Search the AirCaps AI speech-to-text, diarization and speaker-ID API docs.

Hosted MCP server `https://aircaps.ai/docs/mcp`, listed in the official MCP registry as `ai.aircaps/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search documentation** (`search.docs_search_air_caps_ai.search`): Search across the AirCaps AI knowledge base to find relevant information, code examples, API references, and guides. Use this tool when you need to answer questions about AirCaps AI, find specific documentation, understand how features work, or locate implementation details. The search returns contextual content with titles and direct links to the documentation pages. If you need the full content of a specific page, use the query_docs_filesystem tool to `head` or `cat` the page path (append `.mdx` to the path returned from search — e.g. a result at `/some/page` is read with `head -200 /some/pa
