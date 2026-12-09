# AppealDesk US Property Tax Appeal Calculator

Free statutory US county property tax appeal calculator, homestead caps, protest forms & deadlines.

Hosted MCP server `https://mcp.fiscalvivienda.com/mcp`, listed in the official MCP registry as `com.fiscalvivienda/appealdesk-property-tax-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_supported_us_counties** (`tools.appealdesk_property_list_supported_us_counties.get`): List the 15 high-volume US property tax protest counties (TX, FL, IL, NJ, NY, GA, OH) with public effective tax rates, homestead exemptions, official protest form numbers, deadlines, and worksheet URLs.
- **get_county_protest_checklist** (`tools.appealdesk_property_get_county_protest_checklist.get`): Return the step-by-step self-serve property tax appeal checklist, official form number, online settlement portal, deadline, and statutory evidence strategy for a US county or city.
