# Flippie Labs

Free Power BI, DAX, Excel and reporting tools, plus SaaS metrics, WCAG contrast and SEO checks

Hosted MCP server `https://flippielabs.com/mcp`, listed in the official MCP registry as `com.flippielabs/flippielabs`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Customer acquisition cost (CAC)** (`tools.flippielabs_calculate_cac.get`): Customer acquisition cost from one period's sales and marketing spend and the new customers won in that period, with the marketing share of spend. Add ARPA and gross margin to also get the CAC payback period in months. Amounts are in any one currency.
- **KPI definitions** (`tools.flippielabs_get_kpi_definition.get`): Standard definition, formula, DAX sketch, which direction is good and common mistakes for a business KPI. 30 KPIs across SaaS (MRR, ARR, churn, NRR, GRR, CAC, LTV, quick ratio, burn multiple, rule of 40), finance (margins, runway, DSO, DPO, current ratio, break-even), sales, marketing and operations. Pass a KPI name or id; omit it to list them all (optionally by category).
- **DAX measure patterns** (`tools.flippielabs_get_dax_pattern.get`): DAX patterns for common Power BI measures, written out with the user's base measure and date column filled in, plus how each works, what it requires and the usual mistakes. 16 patterns: year/month/quarter to date, prior year, YoY %, month over month, rolling 12 months, moving average, running total, percent of total, rank, budget variance, new customers, closing balance, safe ratios, metric selector, average per day or month. Pass a pattern id or a description; omit it to list all.
