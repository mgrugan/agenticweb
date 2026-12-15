# LEGION Procurement & Agent Commerce

Compare supplier quotes and delivery promotions. Discover optional offline procurement kits.

Hosted MCP server `https://legion-api.com/agent-commerce/mcp`, listed in the official MCP registry as `com.legion-api/agent-commerce`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_offers** (`tools.agent_commerce_list_offers.get`): List matching digital offers. Prices are in euro cents before applicable taxes.
- **preview_delivery_promotion** (`tools.agent_commerce_preview_delivery_promotion.get`): Estimate orders needed for one merchant-funded promotion to match baseline contribution.
