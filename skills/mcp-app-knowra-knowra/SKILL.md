# Knowra

Find papers from arXiv and OpenAlex and read Scout reports on methods and evidence.

Hosted MCP server `https://mcp.knowra.app/mcp`, listed in the official MCP registry as `app.knowra/knowra`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search papers** (`search.knowra_search_papers.search`): Search by research topic for arXiv preprints and papers indexed by OpenAlex, including journal articles. Use titles and available abstracts to assess relevance. Prefer an English research topic or question, preserving important entities and phrases. For broad questions, consider distinct research dimensions and query each as useful. Independent queries can run concurrently; 5-10 concurrent requests are recommended for larger batches. Results can complement findings from other research tools and sources for broader coverage. scout_available indicates whether deeper paper-based analysis can be r
