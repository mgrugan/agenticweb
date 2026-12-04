# DataClue — AI training data

Search and license real-world AI training data: egocentric video, UMI gripper demos, custom EEG.

Hosted MCP server `https://dataclue.app/mcp`, listed in the official MCP registry as `app.dataclue/catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search datasets** (`media.catalog_search_datasets.search`): Search DataClue's catalog of licensable AI training data (egocentric video of real work, UMI gripper demonstrations) with a plain-English need, e.g. "50,000 hours of household manipulation video, 1080p, long sessions". Returns matching datasets with hours in stock, price per hour, scenarios and which requirements they meet, plus custom-collection options when nothing in stock fits.
- **Get pricing and terms** (`media.catalog_get_pricing_and_terms.get`): DataClue's list prices, what is included, quote paths (free samples, paid pilot, volume quote, custom collection), licensing, payment and consent terms.
