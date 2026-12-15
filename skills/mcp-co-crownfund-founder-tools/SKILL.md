# Crown Fund

UK and US founder tools: filing dates, calculators, term sheet and contract checks. No key.

Hosted MCP server `https://mcp.crownfund.co/mcp`, listed in the official MCP registry as `co.crownfund/founder-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List founder calculators** (`tools.founder_tools_list_calculators.get`): List the 239 Counting House calculators (fundraising, growth, cash, UK and US tax, pay) with their inputs. Filter by region (uk or us) and group.
- **Run a calculator** (`tools.founder_tools_run_calculator.get`): Run any Counting House calculator. Pass its id and any inputs to override (others use defaults). Money is in GBP for region uk, USD for us (shared calculators follow the region). Percentages are whole numbers (20 = 20%).
- **Search UK, US, Irish and Indian filings** (`tools.founder_tools_search_filings.search`): Search the Filing Almanac: 472 HMRC, Companies House, IRS, SSA, SEC, FinCEN and state (DE, CA, NY, TX, FL, WA) filings, plus Irish (Revenue, CRO, RBO) and Indian ones, with who files, when, how, penalties and the official source (checked 2026-11-30).
- **Tax rules and rates** (`tools.founder_tools_tax_rules.get`): The rates, thresholds and allowances behind the calculators: UK 2026/27, US federal 2026 (with state summaries) or India new regime, with the official sources they were checked against.
- **Investor readiness figures** (`tools.founder_tools_readiness_questions.get`): The figures the Crown Fund Investor Readiness Score works from, and the yes/no proof points. Pass them to readiness_score.
