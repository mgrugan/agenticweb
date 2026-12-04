# Prognyx oncology intelligence

Live ClinicalTrials.gov oncology trial comparison around an asset, plus landscapes and CI briefings.

Hosted MCP server `https://www.prognyx.com/api/mcp`, listed in the official MCP registry as `com.prognyx/oncology-intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the oncology trial registry** (`tools.oncology_intelligenc_search_registry.search`): Live landscape for a target, asset, company, indication or NCT number: total and active study counts, leading sponsors, phase mix, the most recently updated studies with URLs, and related Prognyx briefings. Counts for phases and sponsors come from a recent sample, stated in the result.
- **Search Prognyx briefings** (`tools.oncology_intelligenc_search_briefings.search`): Prognyx oncology competitive-intelligence briefings (each claim linked to a primary source) matching a drug, company, target or indication, newest first, with URL, date and summary.
