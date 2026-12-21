# RewardsPoints

Plan Australian rewards: match memberships to nearby stores, check savings stacks and energy plans.

Hosted MCP server `https://rewardspoints.com.au/mcp`, listed in the official MCP registry as `au.com.rewardspoints/rewardspoints`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rewards stores near me** (`tools.rewardspoints_find_local_rewards_stores.search`): Local Rewards Explorer: list stores near an Australian postcode or suburb from the RewardsPoints store locator (Overture Maps data), with distance, address, the rewards programmes each store earns and which of the person's memberships match. Stores are listed by distance only.
- **Find rewards programmes** (`tools.rewardspoints_find_rewards_programmes.search`): Search Australian rewards programme guides published by RewardsPoints. Returns editorially checked records, original sources and review dates; not personal eligibility.
- **Rewards outages and changes** (`tools.rewardspoints_check_rewards_service_notice.get`): Check dated RewardsPoints service notices for an Australian rewards programme or store, such as an app outage, cyber incident or a programme closing. Returns the notice, the date we last checked it and the official source. No notice on file does not prove a service is working.
- **Compare shopping rewards and airline transfers** (`tools.rewardspoints_compare_grocery_transfer.get`): Compare complete supermarket rewards with airline transfers. Optionally project 12 months of eligible spending. For a specific flight provide all three of fare, fees and flightPoints. Never initiates transfers.
