# cp0x public data

Read-only cp0x data: referral deals and races, DeFi geo-restrictions, and x402 catalogs.

Hosted MCP server `https://mcp.cp0x.com/mcp`, listed in the official MCP registry as `com.cp0x/public-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List referral deals** (`data.public_data_list_deals.get`): List cp0x referral deals with optional venue filtering. Use this when looking for deals by venue or browsing the deal catalog; links include a cp0x referral code.
- **Compare referral benefits** (`data.public_data_compare_referral_benefits.get`): Compare the benefit the cp0x referral gives over each venue's own referral offer, with example volumes from live cp0x races. Use this when the user wants to know what a cp0x referral code adds on a venue or across a category of venues.
- **List races** (`data.public_data_list_races.get`): List cp0x races with dates and prizes. Use this when finding active or completed races, optionally for one deal.
- **List x402 facilitators** (`data.public_data_list_x402_facilitators.get`): List x402 facilitators and their URLs from cp0x. Use this when looking up facilitator names and endpoints in the cp0x catalog.
- **List cp0x x402 resources** (`data.public_data_list_cp0x_x402_resources.get`): List cp0x's pay-per-call x402 resources with their listed prices and tags; optionally filter by tag. Use this when the user asks about x402 resources or pay-per-call APIs.
