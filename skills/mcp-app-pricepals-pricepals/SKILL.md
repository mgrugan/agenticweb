# PricePals

Compare grocery prices across Seattle-area chains.

Hosted MCP server `https://pricepals.app/mcp`, listed in the official MCP registry as `app.pricepals/pricepals`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Grocery prices in the Seattle area** (`tools.pricepals_find_grocery_prices.search`): Looks up a grocery item by a plain product word, for example "milk" or "chicken breast", and returns the price at each Seattle-area grocery chain PricePals has a price for, lowest first, with what the price is for and a link to that item's page on PricePals. When more items match than are returned, "otherMatches" lists their names; ask again with one of those names for its prices.
