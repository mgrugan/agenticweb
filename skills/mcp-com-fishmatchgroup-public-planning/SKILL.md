# FishMatch Group public planning

Public aquaculture sizing, sourcing-category, market and cost guidance. Read-only.

Hosted MCP server `https://fishmatchgroup.com/api/public/mcp`, listed in the official MCP registry as `com.fishmatchgroup/public-planning`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List sourcing categories** (`tools.public_planning_list_sourcing_categories.get`): Lists FishMatch Group's published aquaculture sourcing categories (RAS, hatcheries, feed, processing, financing and more). Each entry has a technical scope summary, scoping considerations for the buyer to check (buyerOutcomes) and example countries. The considerations are points for the buyer's own assessment, not delivered results, offers, approvals or guarantees; example countries are illustrations, not supplier availability. Read-only; no supplier or team contact.
- **List aquaculture markets** (`tools.public_planning_list_markets.get`): List the aquaculture supply and buyer markets FishMatch Group covers, with region, leading species and a short market note.
- **List aquaculture calculators** (`tools.public_planning_list_calculators.get`): List the aquaculture engineering and economics calculators available (RAS sizing, biomass, FCR, oxygen demand, stocking density, ROI and more), including each calculator's input fields.
- **Get a farm cost guide** (`tools.public_planning_get_cost_guide.get`): Return CAPEX/OPEX benchmarks from a FishMatch Group farm cost guide (tilapia, salmon, seabass/seabream, hatchery). Omit the slug to list available guides.
