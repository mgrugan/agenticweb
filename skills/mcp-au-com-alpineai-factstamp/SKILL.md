# FactStamp

Verify a company, figure or citation before you rely on it. Card or crypto; signed receipt.

Hosted MCP server `https://agents.factstamp.dev/mcp`, listed in the official MCP registry as `au.com.alpineai/factstamp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List what this engine covers** (`finance.factstamp_list_series.get`): Included. What this engine covers, the publisher and as-of date behind each series, and the no-guess rule.
- **List the one-off card packages** (`finance.factstamp_list_card_packages.get`): Included. The one-off card packages as one machine-readable catalogue: the 13 products and their 15 prices in Australian dollars, the unit one payment buys for each SKU, what the package returns, and where the input is sent. One payment each, nothing metered, nothing subscribed. The per-call doors stay open beside them.
