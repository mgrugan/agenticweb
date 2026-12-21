# 百灵鸟 Docs

Search and read the 百灵鸟 docs and API reference. Read-only, no key needed.

Hosted MCP server `https://bln.cn/mcp/docs`, listed in the official MCP registry as `cn.bln/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the docs** (`search.docs_search_docs.search`): Searches the 百灵鸟 docs and API reference: guides, endpoints, parameters, errors and MCP tools. Returns each page the query names first, as one result with the page's summary, then the best matching sections, each with its page `path`, to read in full with `get_docs_page`.
- **Read a docs page** (`search.docs_get_docs_page.get`): Reads one page of the 百灵鸟 docs as Markdown, by its path, such as `/docs/authentication`. Paths come from `search_docs` results or the list in this parameter.
- **Get an API endpoint** (`search.docs_get_api_endpoint.get`): Gets one REST endpoint of the 百灵鸟 API from its OpenAPI document: method, URL, parameters, request body, response fields and the error shape, with every schema inline. Use it before writing code that calls the endpoint.
