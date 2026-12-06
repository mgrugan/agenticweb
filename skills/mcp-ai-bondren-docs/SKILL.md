# Bondren Documentation

Search and read Bondren's public product documentation and API reference. No sign-in.

Hosted MCP server `https://docs.bondren.ai/mcp`, listed in the official MCP registry as `ai.bondren/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bondren documentation** (`shopping.docs_search_docs.search`): Search the Bondren public docs corpus for ranked sections matching a query. Limit defaults to 5, and the ranked result set is the top 10 matching sections. Returns GA and preview results by default; planned content is excluded unless include_planned is true. Each item carries its canonical URL, content hash, maturity, effective availability, and last-reviewed date. Pass page_info.next_cursor as cursor; stop only when page_info.has_more is false.
