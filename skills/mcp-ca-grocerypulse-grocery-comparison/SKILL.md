# GroceryPulse Canada

Read-only grocery-list comparisons for supported Canadian cities, with dated prices and coverage.

Hosted MCP server `https://grocerypulse.ca/api/shopper/mcp`, listed in the official MCP registry as `ca.grocerypulse/grocery-comparison`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Canadian grocery comparison catalogue** (`tools.grocery_comparison_get_grocery_catalog.get`): Lists GroceryPulse's configured Canadian cities, canonical reference items with their ids, quantity units, known chains and checkout eligibility holds: the ids that compare_grocery_list takes. Configured coverage is not current availability or coverage of every nearby branch. Each item is one product at one package size (its name and referenceSize); a different size, variant or brand is a different product.
