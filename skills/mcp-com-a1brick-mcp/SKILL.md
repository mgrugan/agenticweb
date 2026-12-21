# A1 Bricks

A1 Bricks clay facing brick data, declared performance, calculator and quote requests.

Hosted MCP server `https://a1brick.com/mcp`, listed in the official MCP registry as `com.a1brick/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search A1 Bricks clay facing bricks** (`data.mcp_search_bricks.search`): Search the A1 Bricks clay facing brick range by keyword, colour or texture. Returns matching bricks with canonical page URLs, colours, textures and descriptions. Use when a user asks which clay bricks are available or wants a brick for a UK project.
- **List the A1 Bricks range** (`data.mcp_list_bricks.get`): List every published A1 Bricks clay facing brick with its id, name, colour, texture, page URL and short description. Use when you need the complete range without filtering or searching.
- **Get one A1 Bricks clay facing brick** (`data.mcp_get_brick.get`): Get the look, use, confirmed product data, FAQs and canonical URL for one A1 Bricks brick. Declared test values (size, strength, freeze/thaw) come only from the declaration of performance; do not invent them.
- **Get A1 Bricks pricing guidance** (`data.mcp_get_pricing_guidance.get`): Get A1 Bricks pricing tiers and notes: free public data and agent tools, free sandbox, project-quoted clay brick pricing in GBP, and trade terms agreed in writing. Use before telling a user about cost. Brick prices are quoted per project; never invent a price.
