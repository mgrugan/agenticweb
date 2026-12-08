# BotInfo — Advanced Robot Market Data

Checkout-verified prices, stock, US FCC status and buy routes for humanoid and quadruped robots

Hosted MCP server `https://mcp.botinfo.ai/mcp`, listed in the official MCP registry as `ai.botinfo/robot-market-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up advanced robots with verified prices** (`finance.robot_market_data_lookup_robot.search`): Search BotInfo's verified catalog of advanced robots (humanoids, quadrupeds) that can be purchased in the United States and internationally. Understands model names ('unitree g1'), manufacturers, categories ('humanoid', 'robot dog') and price caps ('under $10k'). Returns, per match: the price seen at a real checkout, stock status, the date each figure was last verified, US regulatory status, and the purchase routes with the regions they ship to. Use this when a buyer needs to compare what is actually available and at what price, rather than what a spec sheet claims. Ranking is a deterministic 
