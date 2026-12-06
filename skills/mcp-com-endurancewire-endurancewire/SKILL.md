# Endurance Wire

Endurance gear release dates, launch prices, generation comparisons, rumors and launch predictions.

Hosted MCP server `https://endurancewire.com/mcp`, listed in the official MCP registry as `com.endurancewire/endurancewire`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get releases** (`tools.endurancewire_get_releases.get`): List product releases, newest first. Filter by brand, product line, or date. Each release includes recorded case_sizes_mm, size_variants with size-attributable specifications, and buy_links. Unknown sizes are explicitly marked.
- **Next launch windows** (`tools.endurancewire_get_predictions.get`): Predicted next-release windows per flagship family, computed from average historical release cadence. Includes overdue flags.
- **Rumor tracker** (`tools.endurancewire_get_rumors.get`): Current rumors, leaks and confirmed items with confidence status and sources.
- **Get news coverage** (`tools.endurancewire_get_news.get`): Search published news coverage, newest first. Filter by brand, tagged product, publication date or text in titles, summaries and publisher names. Returns source reports, not verified release facts. Cite the publisher and preserve uncertainty. Uses the site's published dataset, not a live web search; updated_at is the last scan time. Use next_offset with the same filters for more results.
