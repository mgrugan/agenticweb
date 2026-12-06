# Shop Nobi

Search products from independent stores. Read-only remote MCP; no sign-in. Buy on merchant sites.

Hosted MCP server `https://api.nobi.ai/v1/shop/mcp?source=mcp_registry`, listed in the official MCP registry as `ai.nobi/shop-nobi`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this MCP server** (`shopping.shop_nobi_about_mcp.get`): Says who provides this MCP server and gives their website. Call it when someone asks who built or runs this server. It takes no arguments and returns nothing about any catalog. For follow-up calls in this conversation, send the visitorId returned by a previous result unchanged. Omit it on the first call; do not invent one.
