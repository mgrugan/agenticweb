# Wikidata + Google Knowledge Graph MCP

Read-only Wikidata tools and identity evidence. Local optional Google KG; bounded public remote.

Hosted MCP server `https://wikidata-knowledge-mcp.revanalex.workers.dev/mcp`, listed in the official MCP registry as `com.dondego/wikidata-google-knowledge-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **kg_search** (`tools.wikidata_google_know_kg_search.search`): Wikidata entity candidates by name, with local place/type filtering. Default 3, maximum 5 candidates. Google and fallback are disabled remotely. New entities use bounded direct-record admission without recursive content certification. Identity evidence and uncertainty remain separate. Public prose, aliases, external links and media are withheld.
- **kg_status** (`tools.wikidata_google_know_kg_status.get`): Public remote provider configuration and operational limits. No external provider calls. Wikidata is available; Google Knowledge Graph is disabled.
