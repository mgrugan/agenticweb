# UTEC Industry Resource Center

Heavy-industry engineering library for agents: crane wheels, heat treating, CNC, material handling.

Hosted MCP server `https://resources.utec.co/mcp`, listed in the official MCP registry as `co.utec/resources`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the library** (`tools.resources_search.search`): Search the technical articles on crane wheels, heat treating, CNC machining and industrial material handling. Returns ranked results (8 by default, at most 10), each with an id for fetch, a title, the resources.utec.co page url to cite, a snippet and the last_updated date.
- **Browse the library's topics** (`tools.resources_list_topics.get`): List the subject libraries with their sections, categories and article counts, or the articles in one category. Use it to see what the library covers before searching.
