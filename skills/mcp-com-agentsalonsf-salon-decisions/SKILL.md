# Agent Salon SF

SF salon prices, add-ons and source-backed comparisons. No live slots or in-tool booking.

Hosted MCP server `https://agentsalonsf.com/mcp`, listed in the official MCP registry as `com.agentsalonsf/salon-decisions`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search salons** (`tools.salon_decisions_search_merchants.search`): Filter collection=public-research for researched menus, add-ons, public stylist information and policies. Call get_merchant for the full public_research object. Discovery and name/address lookup, not an extras-inclusive price decision. For a supported service with budget, extras or date, start with compare_options. Find San Francisco hair salons and barbers by name/street (q), neighborhood (with nearby), service, date/time and online booking. Returns compact task summaries by default: depth (profiled = researched in depth; listed = public records + the business’s own site, see depth_note), boo
