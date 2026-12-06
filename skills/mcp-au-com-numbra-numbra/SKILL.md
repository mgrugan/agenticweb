# Numbra

Official Australian statistics (ABS, RBA, Cotality) with sources and release pages to cite.

Hosted MCP server `https://numbra.com.au/mcp`, listed in the official MCP registry as `au.com.numbra/numbra`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_series** (`data.numbra_find_series.search`): Search Australian economic series (ABS, RBA, Cotality) by keywords, e.g. 'unemployment rate', 'wage price index', 'sydney median house price'. Every word must match. Returns slugs, exact definitions (seasonal adjustment, unit, frequency) and latest values.
- **latest_releases** (`data.numbra_latest_releases.get`): The most recent Australian data releases, newest first, with headline figures and the release page to cite.
- **upcoming_releases** (`data.numbra_upcoming_releases.get`): Scheduled Australian data releases and RBA decisions, soonest first, with local times.
