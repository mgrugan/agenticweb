# Certa Poland - employment in Poland

Certa Poland: prices, guides, Polish employer cost estimates, assessment and consultation requests.

Hosted MCP server `https://certapoland.com/mcp`, listed in the official MCP registry as `com.certapoland/assessment`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_services** (`tools.assessment_get_services.get`): List packages and pricing for hiring and payroll in Poland (single source of truth for price). `serviceRoutes` lists the three routes (direct employment, Polish company setup, running a Polish entity) with price type fixed/from/range/quoted_after_assessment; `amount: null` means quoted after assessment, never zero.
- **search_guides** (`tools.assessment_search_guides.search`): Search the published guides on hiring, payroll, social security and permanent-establishment risk in Poland. Returns Markdown excerpts with a citable URL for each guide.
- **estimate_employment_cost** (`tools.assessment_estimate_employment_cost.get`): Estimate the full employer cost ("gross-to-gross") of one employment contract in Poland from a monthly gross salary in PLN. Indicative model for a foreign employer with no Polish establishment: returns the January breakdown, the low/high band driven by the statutory accident-insurance rate, and the assumptions behind every number. `estimate.totalMonthly` is one person's January employment cost WITHOUT Certa's fee and WITHOUT setup. The additive `budget` block adds, for an optional headcount, the Certa fee (EUR 300 per employee per month, from get_services) and the model-year total (sum of 12 m
