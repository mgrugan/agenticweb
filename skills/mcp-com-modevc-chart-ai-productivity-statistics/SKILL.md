# Mode VC Chart: AI Productivity Statistics: What AI Users Say They Gain

86% of surveyed Claude users say AI makes them faster and 82% say it widens what they can do..

Hosted MCP server `https://modevc.com/api/mcp/chart-ai-productivity-statistics`, listed in the official MCP registry as `com.modevc/chart-ai-productivity-statistics`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest Charts from the Mode VC Chart of the Day** (`data.chart_ai_productivit_get_venture_chart_of_the_day.get`): Returns the most recent charts from Mode VC's Chart of the Day archive (one new chart per day, mostly AI model, adoption, developer-package and pricing data), newest first, each with its claim, takeaway, URL and cited sources.
- **Search the Chart of the Day Archive** (`data.chart_ai_productivit_search_charts.search`): Searches every chart in the Mode VC Chart of the Day archive by keyword over title, claim, takeaway and keywords. Returns claims, takeaways, canonical URLs, markdown endpoints and cited sources. The archive grows by one chart a day; the response states its current size.
- **Search the Mode VC Investor Atlas** (`data.chart_ai_productivit_search_investors.search`): Searches the Mode VC Investor Atlas, a directory of venture capital firms and their partners compiled from public information (counts are in the response). Filter by firm or partner name, sector, entry stage, and headquarters or location. Stage and check size are as reported by each firm where available; it does not hold portfolio companies or fund performance.
- **Mode VC Investment Thesis and Criteria** (`data.chart_ai_productivit_get_mode_vc_thesis_and_crite.get`): Returns Mode VC's published investment parameters as stated on https://modevc.com/thesis: ticket size, geography focus, stage, core conviction and how to pitch.
- **SAFE Conversion and Dilution Calculator** (`data.chart_ai_productivit_calc_safe_dilution.get`): Models how stacked SAFEs convert at a priced round and what the founders keep, including the option pool top-up (pool in the pre-money or post-money). Same math as https://modevc.com/tools/safe-calculator. Illustrative model, not legal or tax advice.
- **83(b) Election, QSBS and Delaware Franchise Tax Calculator** (`data.chart_ai_productivit_calc_83b_qsbs_delaware.get`): Computes the 83(b) filing deadline and tax on the grant, the federal tax saved by a QSBS (Section 1202) exclusion at a given sale price, and Delaware franchise tax under both methods. Federal tax only, top federal rates assumed, no state tax or AMT. Same math as https://modevc.com/tools/83b-qsbs-calculator. Illustrative model, not tax advice.
