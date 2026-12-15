# FirstVendorIn

Counts of new business openings, moves, build-outs and inspection warnings by US city and ZIP.

Hosted MCP server `https://firstvendorin.com/mcp`, listed in the official MCP registry as `com.firstvendorin/new-business-counts`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cities with new business counts** (`tools.new_business_counts_covered_cities.get`): Lists the US cities that have published new business counts, with each city's slug, 3-digit ZIP area, records in the last 30 and 7 days, new openings and page link, plus totals and the newest data date. Optional state filter (2-letter code, like TX). Use it to find the slug to pass to new_business_counts, or to compare cities.
- **Commercial cleaning monthly price estimate** (`tools.new_business_counts_cleaning_quote_estimate.get`): Estimates a monthly price for recurring commercial cleaning from the facility type, cleanable square feet and visits per week (restrooms, people in the building and cleaner wage are optional). Uses the same math and cost assumptions as the FirstVendorIn quote calculator: wage, payroll costs, supplies, overhead and a profit target. Returns three monthly prices (Good, Better, Best), price per visit, hours per visit and per month, price per square foot and every assumption used. An estimate from stated assumptions, not a survey of market prices.
- **FirstVendorIn plans and prices** (`tools.new_business_counts_plans_and_pricing.get`): FirstVendorIn's plans and terms: the free plan, Starter and Growth with monthly and yearly prices in USD, custom plans, how many companies can lock an area, the first-month guarantee, cancellation, what a lead is and the contact email. No arguments.
