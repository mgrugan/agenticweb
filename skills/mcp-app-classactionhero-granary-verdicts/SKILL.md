# Granary Data verdicts

Public-record verdicts: exclusion, entity, owner, conflict, ledger. Dated receipts.

Hosted MCP server `https://mcp.classactionhero.app/mcp`, listed in the official MCP registry as `app.classactionhero/granary-verdicts`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open settlements** (`data.granary_verdicts_search_settlements.search`): Search open U.S. class action settlements currently tracked by Class Action Hero by keyword (matches name, eligibility text, and administrator). Returns matching settlements with deadlines, funds, and official claim links. Example: {"query": "data breach", "limit": 5}.
- **List settlements closing soon** (`data.granary_verdicts_list_closing_soon.get`): List open settlements whose claim deadline falls within the next N days (Pacific time), soonest first. Only settlements with a dated deadline are included. Example: {"days": 14, "limit": 20}.
- **List closed settlements** (`data.granary_verdicts_list_closed_settlements.get`): List closed settlements from the Class Action Hero archive, optionally filtered by keyword. Each result includes the payment stage from Payment Watch when the case is tracked there. A payment stage of 'unknown' or a missing payment date means no distribution has been announced that we have found — it does not prove no payment occurred. Example: {"query": "equifax", "limit": 10}.
- **Check a company for breach settlements** (`data.granary_verdicts_check_breach.get`): Find open data-breach class action settlements for a company or organization (for example, a company that sent the user a breach notification letter). Returns the matching open breach settlements with claim deadlines and official claim links. A count of 0 means Class Action Hero has not verified an open breach settlement for that company — it does not prove none exists. Example: {"company": "Equifax"}.
