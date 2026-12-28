# Home Project Costs

US prices for 24 home projects, quote checks, material comparisons and how much to buy.

Hosted MCP server `https://deckcosts.com/mcp`, listed in the official MCP registry as `com.deckcosts/deckcosts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate what a home project costs** (`tools.deckcosts_estimate_project_cost.get`): Low, typical and high price of one home project in the United States, installed, by size, material and state. Good for "how much does a 12x16 composite deck cost", "cost to tile a shower" and "what does mowing a quarter acre cost". If the user already has a contractor's price use check_project_quote.
- **Check a contractor's quote** (`tools.deckcosts_check_project_quote.get`): Says whether a contractor's price for a home project is low, normal or high against published prices for the same size, material and state. Good for "I was quoted $9,000 to pave my driveway, is that fair".
- **Compare materials for one project** (`tools.deckcosts_compare_materials.get`): Every material for the same job side by side, cheapest first, with low, typical and high installed prices. For decks, patios and floors it can add upkeep and replacement over the years. Good for "vinyl plank or hardwood", "pavers or concrete" and "is sod cheaper than seed".
- **List the projects this can price** (`tools.deckcosts_list_projects.get`): All the home projects this server can price, with the size each one needs, its materials and the size used if you leave it out.
- **Statistics on home projects** (`tools.deckcosts_home_project_statistics.get`): Checked numbers on American home projects, to cite in an article or an answer: what homeowners really paid, how many do the work themselves, how common decks and patios are, material prices, wages and resale value. Covers decks, patios, paving, painting, tile, flooring and lawns. Each number comes with who measured it, the period, the sample, the origin and a link to cite. For the price of your own job, use estimate_project_cost.
