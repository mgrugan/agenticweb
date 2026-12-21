# eSIM Mentor

Compare travel eSIM plans from reviewed providers: cheapest first, dated prices, trip planning.

Hosted MCP server `https://esimmentor.com/mcp`, listed in the official MCP registry as `com.esimmentor/esim-comparator`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a destination** (`travel.esim_comparator_find_destination.search`): Resolve a place name (country, ISO code, region, or a popular place like Bali or Dubai) to the destinations eSIM Mentor covers, with the number of plans for each. Call it when the destination is unclear.
- **Typical eSIM prices in a country** (`travel.esim_comparator_get_price_index.get`): From the eSIM Mentor World eSIM Price Index (rebuilt daily): the median and cheapest price across providers for standard baskets (1 GB 7 days, 3 GB 7 days, 10 GB 30 days, unlimited 7 days) and how many GB $10 buys, for one country. Use it for "how much does an eSIM cost in X" or to judge whether a price is good.
- **eSIM Mentor discount codes** (`travel.esim_comparator_get_coupon.get`): eSIM Mentor's own discount codes that are currently verified, by provider. Returns nothing for a provider without a verified eSIM Mentor code.
- **Estimate data needed for a trip** (`travel.esim_comparator_estimate_trip_data.get`): Estimate how many GB a traveller needs for a trip from its length and how they use their phone (light: maps and messages; standard: plus social media and some video; heavy: video, video calls, hotspot). Returns the total GB with a range, the daily figure and a suggested plan size. Useful when the traveller does not know how much data to buy.
- **eSIM overview for a destination** (`travel.esim_comparator_get_destination_guide.get`): One-screen eSIM overview for a country: how many plans and providers eSIM Mentor lists, the mobile networks the plans use, the cheapest plan for a short and a long trip, typical prices from the World eSIM Price Index, and the link to eSIM Mentor's full guide for that country.
