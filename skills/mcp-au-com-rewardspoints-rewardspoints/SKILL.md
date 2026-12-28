# RewardsPoints

Plan Australian rewards: match memberships to nearby stores, check savings stacks and energy plans.

Hosted MCP server `https://rewardspoints.com.au/mcp`, listed in the official MCP registry as `au.com.rewardspoints/rewardspoints`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rewards stores near me** (`tools.rewardspoints_find_local_rewards_stores.search`): Local Rewards Explorer: list stores near an Australian postcode or suburb from the RewardsPoints store locator (Overture Maps data), with distance, address, the rewards programmes each store earns and which of the person's memberships match. Use for a location-only query or optional membership matches, not a spend calculation. Locations are open-map data, not confirmed current opening hours or stock. Stores are listed by straight-line distance only.
- **Find rewards programmes** (`tools.rewardspoints_find_rewards_programmes.search`): Find Australian rewards programme guides by programme name, category or meaningful keyword. Returns editorially checked records, official sources, review dates and relevant published service notices; not a balance lookup, live status check or personal eligibility.
- **Rewards outages and changes** (`tools.rewardspoints_check_rewards_service_notice.get`): Use for a programme or retailer outage, incident or closure, e.g. Is Everyday Rewards down? Returns matching published notices, their individual review dates and official sources, with a link to the status hub. No live uptime test, no notice on file is not proof of normal service. A notice mentioning a partner can relate only to that partner activity.
- **Compare shopping rewards and airline transfers** (`tools.rewardspoints_compare_grocery_transfer.get`): Calculate hypothetical standard shopping-discount and airline-conversion blocks for Flybuys to Velocity or Everyday Rewards to Qantas. Optionally project 12 months of eligible spend or compare a quoted flight (provide fare, fees and flightPoints together). Includes dated standard-rate sources and relevant published notices when available. Never implies a transfer is available now or initiates one.
