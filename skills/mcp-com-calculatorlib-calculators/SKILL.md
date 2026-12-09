# CalculatorLib

Exact, cited answers from 8,000+ calculators: tax, payroll, loans, health, math and unit conversion.

Hosted MCP server `https://calculatorlib.com/mcp`, listed in the official MCP registry as `com.calculatorlib/calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search calculators** (`tools.calculators_search_calculators.search`): Search about 8,000 CalculatorLib calculators by keyword in any of its 12 languages, including payroll, tax and social-insurance calculators for Asian markets (year-correct, legal editions cited where available). Returns the best matches ranked by relevance and popularity, each with its name (what run_calculator takes), title and a ready-to-use input schema. Example queries: "Vietnam personal income tax", "lương gross sang net".
- **Browse calculators** (`tools.calculators_browse_calculators.get`): Browse CalculatorLib by category: with no category, the main categories (name, number of calculators) and the 12 most popular calculators; with a category, its 24 most popular calculators (one page). Other calculators are found by keyword with search_calculators.
