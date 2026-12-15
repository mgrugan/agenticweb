# CalculatorLib

Exact, cited answers from 8,000+ calculators: tax, payroll, loans, health, units, FX, batch runs.

Hosted MCP server `https://calculatorlib.com/mcp`, listed in the official MCP registry as `com.calculatorlib/calculators`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search calculators** (`tools.calculators_search_calculators.search`): Find calculators by keyword: about 8,000 in 12 languages, incl. Asian payroll, tax and social insurance with legal editions. Hits carry name (for run_calculator), title and input schema. Not for unit conversion or equations.
- **Browse calculators** (`tools.calculators_browse_calculators.get`): Browse by category: none gives the main categories and the 12 most popular calculators; a category gives its 24 most popular (one page). Anything else: search_calculators.
