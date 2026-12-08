# yonyon.ai Docs

Read-only yonyon.ai documentation: search, list and read pages as Markdown. No sign-in.

Hosted MCP server `https://yonyon.ai/api/mcp/docs`, listed in the official MCP registry as `ai.yonyon/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search docs** (`search.docs_search_docs.search`): Use this when you need to find which yonyon.ai documentation page answers a question. Returns the matching doc ids, titles and paths, so you can follow up with read_docs.
- **List docs** (`search.docs_list_docs.get`): Use this when you want to see everything the docs cover before choosing a page. Returns every page this server can read, with id, title and path: developers, auth, pricing, sandbox, llms, MCP, api-versioning, homepage, agent-instructions.
- **Read docs** (`search.docs_read_docs.get`): Use this when you know which page you need. Returns that yonyon.ai documentation page as markdown. Pass the id from list_docs or search_docs (developers, auth, pricing, sandbox, llms, mcp, api-versioning, home, agent-instructions).
