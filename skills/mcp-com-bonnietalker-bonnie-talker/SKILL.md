# Bonnie Talker — Alcohol Gifting, Bottle Comparisons & Live UK/US/EU Deals

Compare 329+ bottles by flavour, build cocktail gift sets and check live UK, US and EU shelf prices.

Hosted MCP server `https://www.bonnietalker.com/api/v1/mcp`, listed in the official MCP registry as `com.bonnietalker/bonnie-talker`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find drinks and gifts** (`tools.bonnie_talker_recommend_drinks_or_gifts.get`): Find bottles by flavour, occasion, exact reference and available budget. Check the market and pricing status on each result.
- **Build a cocktail gift set** (`tools.bonnie_talker_build_cocktail_gift_bundle.get`): Find the bottles needed for a cocktail and see combined prices for exact packs. Includes the serving card.
- **Identify bottles and preferences** (`tools.bonnie_talker_parse_shelf_or_intent.get`): Read bottle names and shopping intent from plain text. Returns matched bottle IDs and budget information.
- **Check current retailer offers** (`tools.bonnie_talker_get_live_deals.get`): List currently verified bottle prices in the selected market. A price is only described as a discount when a comparison is documented.
- **Read the Drinks Stock Exchange** (`tools.bonnie_talker_get_live_market_deals.get`): Read UK supermarket comparisons or location-specific US shelf prices. Specify region US for dollars and proof, or UK for sterling and ABV. Empty alerts mean no qualifying observations.
