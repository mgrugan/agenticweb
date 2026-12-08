# cp0x public data

Read-only cp0x data: referral deals and races, DeFi geo-restrictions, and x402 catalogs.

Hosted MCP server `https://mcp.cp0x.com/mcp`, listed in the official MCP registry as `com.cp0x/public-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List referral deals** (`data.public_data_list_deals.get`): List cp0x referral deals with optional venue filtering. Use this when looking for deals by venue or browsing the deal catalog; links include a cp0x referral code.
- **Compare referral benefits** (`data.public_data_compare_referral_benefits.get`): Compare the benefit the cp0x referral gives over each venue's own referral offer, with example volumes from live cp0x races. Use this when the user wants to know what a cp0x referral code adds on a venue or across a category of venues.
- **List races** (`data.public_data_list_races.get`): List cp0x races with dates and prizes. Use this when finding active or completed races, optionally for one deal.
- **About cp0x** (`data.public_data_about_cp0x.get`): Who cp0x is and how much it has passed on to its users, valued at today's token prices: mission, values, sites, channels, 2025 figures and every distribution with token amounts. Use this when a user asks what cp0x is, what it gave its users, or where to find its sites and channels.
- **List cp0x open-source repositories** (`data.public_data_list_cp0x_open_source.get`): List public open-source repositories of cp0x: permissionless DeFi interfaces and tools, from GitHub. Use this when looking for cp0x interfaces, tools or source code.
