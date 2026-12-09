# RFix

Create RF signal projects from prompts, inspect graphs, and export IQ data.

Hosted MCP server `https://mcp.rfix.ai/mcp`, listed in the official MCP registry as `ai.rfix/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **rfix_list_blocks** (`data.mcp_rfix_list_blocks.get`): Search the shipped RFIX block catalog by keyword. Use this when you need to find specific block types not already returned by rfix_plan_scenario. Queries like radar, ship, aircraft, communication, 3d, doppler, dmr, or wifi return relevant blocks with parameter schemas. Includes parameter schemas inline.
- **rfix_list_capabilities** (`data.mcp_rfix_list_capabilities.get`): List high-level RFIX capability families for planning without flooding context. Use this before block search when the request is broad, then call rfix_search_block_catalog for likely concrete node types.
- **rfix_search_block_catalog** (`data.mcp_rfix_search_block_catalog.search`): Search concrete RFIX node types by natural-language keywords without returning full parameter schemas. Use this before constructing add_node actions, then call rfix_get_block_details for the selected nodeTypes.
