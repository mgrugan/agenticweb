# Class Action Hero

Open U.S. class action settlements: deadlines, funds, and whether closed cases have paid.

Hosted MCP server `https://mcp.classactionhero.app/`, listed in the official MCP registry as `app.classactionhero/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_settlements** (`tools.mcp_search_settlements.search`): Search open U.S. class action settlements currently tracked by Class Action Hero by keyword (matches name, eligibility text, and administrator). Returns matching settlements with deadlines, funds, and official claim links.
- **list_closing_soon** (`tools.mcp_list_closing_soon.get`): List open settlements whose claim deadline falls within the next N days (Pacific time), soonest first. Only settlements with a dated deadline are included.
- **list_closed_settlements** (`tools.mcp_list_closed_settlements.get`): List closed settlements from the Class Action Hero archive, optionally filtered by keyword. Each result includes the payment stage from Payment Watch when the case is tracked there. A payment stage of 'unknown' or a missing payment date means no distribution has been announced that we have found — it does not prove no payment occurred.
