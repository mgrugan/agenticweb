# Merchant Fee

What Australian businesses pay to accept cards: published provider prices compared, with sources.

Hosted MCP server `https://merchantfee.com.au/mcp`, listed in the official MCP registry as `au.com.merchantfee/card-fees`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fee benchmark for a kind of business** (`tools.card_fees_get_fee_benchmark.get`): Effective card payment rate (25th percentile, median, 75th percentile) for comparable Australian businesses, from merchant statements uploaded with consent. A benchmark cell is returned only when it holds at least 10 businesses; otherwise a wider cell is returned and labelled, or the Reserve Bank of Australia's published averages. All three arguments are optional. Returns aggregates only.
- **A provider's published prices** (`tools.card_fees_get_provider_pricing.get`): One provider's published card payment rates and terminal prices, copied from its own website, plus the average fee the Reserve Bank of Australia reports its merchants paid where the provider is a large acquirer. Each figure has its source page and checked date. A null field means the provider's page does not give that figure.
- **Link to the statement check** (`tools.card_fees_get_statement_check_link.get`): The link where a person can upload their own merchant statement, or type in two numbers, to see their effective rate. Says what happens to the file. Takes no arguments.
- **Sources and checked dates** (`tools.card_fees_get_sources.get`): Every source page the figures come from, with the date each was last checked. Takes no arguments.
