# FrogCog lookups

Home appliance facts with sources: maker warranty lengths, registration, upkeep. US and UK.

Hosted MCP server `https://mcp.frogcog.com/mcp`, listed in the official MCP registry as `com.frogcog/lookups`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Maker's warranty for a brand** (`tools.lookups_warranty_terms.get`): Look up how long a maker's own warranty runs for a brand of home appliance in the United States or the United Kingdom, with the maker's page as the source, and whether the maker asks for registration and by when. Use it when someone asks how long a warranty lasts or whether to register a product. It takes a brand, a country and optionally a category; it does not take or need any purchase details. The brand list also holds names a smart home hub gives, such as "Samsung Electronics Co., Ltd.". To give an end date, add the years to the person's purchase date. When the answer has "known": false, F
- **Upkeep job for a kind of appliance** (`tools.lookups_upkeep_job.get`): Look up the routine upkeep for one kind of home device (for example a smoke alarm, a furnace filter or a dryer vent): how often it is due, what to buy for it, and the public safety body or maker page the interval comes from. Use it when someone asks how often something should be checked, cleaned or replaced. The list also holds the device types a smart home hub shows, such as "Smoke CO Alarm" or "Laundry Dryer". When the answer has "known": false, FrogCog has no sourced interval for that device in that country: say so, without suggesting one.
- **Home jobs for the season** (`tools.lookups_seasonal_checklist.get`): Get the short list of home upkeep jobs for a month of the year in the United States or the United Kingdom, each with its public source. Use it when someone asks what to do around the home this season or this month.
- **Protection plan providers and their public ratings** (`tools.lookups_protection_plans.get`): List protection plan providers for a single appliance or for a whole home in the United States or the United Kingdom, with each provider's own public rating and how it is regulated. Nothing is ranked or recommended. Use it when someone asks who sells appliance or home protection plans.
