# CalculatorLib

Year-correct, cited payroll and tax numbers for Asia (Vietnam first) plus ~8,000 calculators.

Hosted MCP server `https://calculatorlib.com/mcp`, listed in the official MCP registry as `com.calculatorlib/calculators`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search calculators** (`tools.calculators_search_calculators.search`): Search CalculatorLib by keyword in any of its 12 languages — payroll, tax and social-insurance calculators for Asian markets (year-correct, legal editions cited where available) and about 8,000 general calculators. Returns the best matches (name, title, and a ready-to-use input schema) ranked by relevance and popularity. Call this FIRST, then call run_calculator with the chosen name. Example queries: "Vietnam personal income tax", "lương gross sang net", "mortgage monthly payment", "body mass index".
- **Browse calculators** (`tools.calculators_browse_calculators.get`): Browse CalculatorLib by category: with no category, the main categories (name, number of calculators) and the 12 most popular calculators; with a category, its 24 most popular calculators (one page, no further pages). Use search_calculators to find any other calculator by keyword, then run_calculator.
