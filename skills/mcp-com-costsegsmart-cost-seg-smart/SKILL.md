# com.costsegsmart/cost-seg-smart

Cost segregation study pricing and Year-1 depreciation/tax-savings estimates for US properties.

Hosted MCP server `https://costsegsmart.com/mcp`, listed in the official MCP registry as `com.costsegsmart/cost-seg-smart`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quote a cost segregation study** (`tools.cost_seg_smart_get_cost_seg_quote.get`): Quote a CPA-ready cost segregation study for a US real estate property. Returns the study cost in USD, estimated Year-1 accelerated depreciation, and (when a tax bracket is provided) Year-1 tax savings and ROI on the study fee. Pure tier-matrix lookup — no engine run, no charge to the buyer, safe to call repeatedly. Use this before generating a payment link so you can confirm the price with the buyer. Does not provide tax advice.
