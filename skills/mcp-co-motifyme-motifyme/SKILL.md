# MotifyMe

UK car checks by reg: MOT, tax, history and factory spec reports, recalls, fuel prices, used cars.

Hosted MCP server `https://motifyme.co/mcp`, listed in the official MCP registry as `co.motifyme/motifyme`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search used cars** (`tools.motifyme_search_marketplace.search`): Search live used vehicle listings on the MotifyMe marketplace (UK dealers). Returns up to 20 results per call with price, mileage, dealer and the public listing url.
- **Makes and models in stock** (`tools.motifyme_list_makes_and_models.get`): Makes (and optionally models of one make) currently in stock with counts and the matching motifyme.co hub page url.
- **Search dealer storefronts** (`tools.motifyme_search_dealers.search`): Find dealers on the marketplace by name or town. Returns name, town, stock count and the public storefront url (no contact details).
- **Search the blog** (`tools.motifyme_search_blog.search`): Search published MotifyMe blog posts (UK car buying, selling, finance introductions, running costs, fuel, tax, MOT). Returns title, summary, category, date and url.
- **List website pages** (`tools.motifyme_list_site_pages.get`): List public motifyme.co pages (guides, tools, finance pages, fuel price pages) from the sitemap, optionally filtered by keyword.
- **UK fuel prices: cheapest near a place and UK averages** (`tools.motifyme_uk_fuel_prices.get`): Cheapest petrol or diesel prices at fuel stations near a UK postcode, postcode district or town (for example RG1, RG1 8DF or Reading), from the government Fuel Finder forecourt price data, with each station address, price in pence per litre, distance in miles and when the price was last updated. Also returns the latest UK average petrol and diesel pump prices from the weekly DESNZ road fuel prices, with weekly change. Leave location empty for UK averages only.
