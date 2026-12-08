# Krankenkasse Copilot

Swiss health insurance 2027: rank every insurer, model and deductible with official BAG data.

Hosted MCP server `https://krankenkasse-copilot.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.krankenkasse-copilot/krankenkasse-copilot`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find postcode** (`data.krankenkasse_copilot_find_postcode.search`): Look up a Swiss postcode: municipalities, canton and BAG premium region. Use it when a postcode may cover several municipalities.
- **Compare basic insurance 2027** (`data.krankenkasse_copilot_compare_insurance.get`): Rank every insurer, model and deductible for one person by the full yearly cost for 2027 (premiums plus the bills they pay themselves). Returns the best options, the best deductible, the break-even point, the worst case and the saving against their current insurance.
- **Personal dashboard link** (`data.krankenkasse_copilot_dashboard_link.get`): Make a link to the person's own dashboard: their current plan next to the cheapest options for 2027 (also the cheapest if they stay with their insurer), a tracker for the deductible used this year, and the deadlines. The numbers are in the link fragment and stay in their browser. Give them the link to open.
- **Switching deadlines** (`data.krankenkasse_copilot_switching_deadlines.get`): The dates that matter for changing Krankenkasse, model or deductible for 2027, with days left from today.
