# com.electricskateboard/electricskateboard

Live prices for e-skateboards, onewheels, scooters and e-bikes: buy now or wait, with the evidence.

Hosted MCP server `https://electricskateboard.com/mcp`, listed in the official MCP registry as `com.electricskateboard/electricskateboard`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tracked products** (`tools.electricskateboard_search_products.search`): Finds products by name or brand across about 480 shops. Returns, for each match, the cheapest shop, how many shops carry it, our verdict on the price, and the product URL.
- **Today's proven deals** (`tools.electricskateboard_todays_deals.get`): Claims we can defend today, by kind: real_deal (cheapest anywhere, or a sale a competitor confirms), just_dropped (fell since our last reading), lowest_we_have_seen, cheaper_than_years_ago (beats a dated capture), you_just_missed_it (climbed back), and last_one_standing (at least three shops carry it and exactly one can still ship it — a scarcity fact no single shop can report about itself). Recomputed twice a day.
- **Discounts that are not discounts** (`tools.electricskateboard_fake_sales.get`): Products where one shop advertises a discount while another quietly charges less for the same thing, or where the crossed-out price is one nobody actually charges.
