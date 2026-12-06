# AI-BELARUS — Belarus business registry

Belarusian companies by UNP: state registry answers with source and sha256 for every fact.

Hosted MCP server `https://ai-belarus.by/mcp`, listed in the official MCP registry as `by.ai-belarus/registry`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a legal entity by name or UNP** (`data.registry_search_companies.search`): Search collected Belarusian legal entities by name fragment or UNP. Only legal entities are found by name (sole proprietors never are). Absence here is not absence in the state registry. Поиск юрлица по названию или УНП среди собранного.
- **Sources & coverage (provenance)** (`data.registry_sources_and_coverage.get`): Machine-readable trust card of the registry itself: every source with provenance (organ, tier, URL) and its DECLARED access/rights (machine_api_authorization, terms_status) AS DECLARED in config — not asserted by this tool; plus coverage (claims and evidence per source, which sources give canon) and grounding invariants (total claims, how many lack evidence, off-source, freshness). Technical availability is NOT a legal right to use or redistribute the data. Карточка доверия: источники, права как задекларированы, покрытие и заземление.
