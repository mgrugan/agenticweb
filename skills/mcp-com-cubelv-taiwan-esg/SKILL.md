# Taiwan ESG

Taiwan ESG in English: company emissions and disclosures, carbon fees, carbon offsets, grid factors.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-esg`, listed in the official MCP registry as `com.cubelv/taiwan-esg`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get carbon fees** (`tools.taiwan_esg_get_carbon_fees.get`): Taiwan carbon fee rates, thresholds and adjustments, with a fee calculation for given annual emissions. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-esg/): each call names a method and passes its arguments in args.
- **Get electricity emission factors** (`tools.taiwan_esg_get_emission_factors.get`): Taiwan's grid electricity emission factor by year, with the emissions of a given amount of electricity. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-esg/): each call names a method and passes its arguments in args.
