# Phantom Pipe

Find UK incorporations by SIC and town, buyer maps, weekly rival reports, and GTM services.

Hosted MCP server `https://phantompipe.com/mcp`, listed in the official MCP registry as `com.phantompipe/phantom-pipe`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_offers** (`search.phantom_pipe_list_offers.get`): List Phantom Pipe services, published prices, and samples. Scoped work may need a quote. The quote_request details are for direct HTTP intake; use the submit_brief tool schema for MCP inquiries.
- **get_rival_changes_link** (`search.phantom_pipe_get_rival_changes_link.get`): Build the weekly rival report URL for Milo (Plazmi), Botto and Infinite Objects. Changed fields cost 0.10 each via Tempo MPP, Base USDC x402, or prepaid. A report with no changes is free. This tool does not fetch the report or pay. Pass ?amount=0.10 on POST /api/prepaid/keys or on POST /api/prepaid/top-up with the Bearer key and no body. Request 0.005001 to 1.000000 USDC with up to six decimal places. Without amount, new quotes from /api/prepaid/keys use the default 0.005001–0.010000 USDC range. Send the exact quoted amount, which can differ slightly from the request. Unused balance never expi
