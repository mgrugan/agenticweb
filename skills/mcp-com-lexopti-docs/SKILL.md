# LexOpti developer documentation

Search and read the LexOpti API, SDK and embedding documentation (en, fr).

Hosted MCP server `https://developers.lexopti.com/mcp`, listed in the official MCP registry as `com.lexopti/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the documentation** (`search.docs_search_docs.search`): Searches the LexOpti developer documentation (guides, SDK, API operations). Returns the best sections with their URL and a snippet.
- **Read a documentation page** (`search.docs_get_page.get`): Reads a page of the documentation as Markdown, or one of its sections (by its heading). A page without French version answers in English, with fallback: true.
- **List the documentation pages** (`search.docs_list_pages.get`): Lists every page of the documentation with its slug, title and description.
- **Read an API operation** (`search.docs_get_api_operation.get`): Reads one operation of the LexOpti API: method and path, parameters, request body schema, responses and errors, and its TypeScript SDK example. An operation without French version answers in English, with fallback: true.
