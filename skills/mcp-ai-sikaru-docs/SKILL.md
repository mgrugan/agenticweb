# Sikaru Docs

Read-only search over the public Sikaru documentation: managed agents, inference, evals and traces.

Hosted MCP server `https://docs.sikaru.ai/_mcp/server`, listed in the official MCP registry as `ai.sikaru/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search docs.sikaru.ai Docs** (`search.docs_searchdocs.search`): Search the documentation at https://docs.sikaru.ai. Returns ranked results with title, url, section anchor and a snippet, in rank order. Use fetchPage to read a result in full.
- **Keyword search docs.sikaru.ai Docs** (`search.docs_keywordsearch.search`): Keyword search over the documentation at https://docs.sikaru.ai. Use a short task phrase or exact identifier. For natural-language questions, batch distinct terms in additionalQueries and set includeExcerpts to true to read the top matching passages and code examples. Cite the returned urls. If the excerpts lack key details, pass a result's url verbatim to fetchPage.
- **Ask docs.sikaru.ai Docs** (`search.docs_askdocs.get`): Ask a question about the documentation at https://docs.sikaru.ai. The site's AI assistant searches the docs and returns a written answer with source URLs. Slower than searchDocs; use it when you want an answer rather than results to read.
