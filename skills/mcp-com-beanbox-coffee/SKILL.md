# Bean Box Coffee Catalog

Search Bean Box's in-stock specialty coffees and coffee plan prices. No account needed.

Hosted MCP server `https://beanbox.com/mcp/coffee`, listed in the official MCP registry as `com.beanbox/coffee`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What this server can do** (`shopping.coffee_help.get`): Start here. What this Bean Box coffee catalog does, its tools with example requests, and how a person buys a coffee or connects their own Bean Box account.
- **Search coffees** (`shopping.coffee_search_coffees.search`): Search the coffees Bean Box has in stock right now. Combine any filters; `tags` filters on anything in `coffee_filters` (caffeine, half-caf, espresso, organic, varietal, roaster, tasting notes and more) — use it for any kind of coffee, since `query` only matches words in the coffee name, roaster, and tasting notes. Returns roast_id, name, roaster, tasting notes, roast level, the starting price, the coffee's page URL and an image URL — then use `coffee` for sizes, grinds and prices. At most 25 results; narrow the filters for more.
- **Ways to browse coffees** (`shopping.coffee_coffee_filters.get`): Every way to filter coffees — roast level, caffeine (decaf, half-caf), espresso, cold brew, origin, process, taste, tasting notes, varietal, organic / fair trade, roaster, and more — as the exact `tags` search_coffees accepts, with how many coffees are in stock for each. Check it before saying Bean Box doesn't carry a kind of coffee.
- **Coffee plan options and prices** (`shopping.coffee_plan_catalog.get`): What a Bean Box coffee plan costs ("how much is two bags every three weeks?"). The coffee plan menu: roast styles, whole bean or ground, quantities, delivery frequencies, and pay-per-delivery vs. annual prepay, with prices. Pass all five choices (curation, format, quantity, frequency, payment) for that plan's exact price.
