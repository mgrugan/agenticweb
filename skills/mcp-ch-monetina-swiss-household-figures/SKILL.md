# Monetina: Swiss household figures and calculators

Swiss household figures 2027 with official sources: premiums, 3a, AHV, tax deadlines, budgets

Hosted MCP server `https://monetina.ch/mcp`, listed in the official MCP registry as `ch.monetina/swiss-household-figures`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Swiss figures 2027** (`tools.swiss_household_figu_swiss_figures.get`): Every Swiss figure Monetina uses for the edition 2027, with value, unit, validity, basis (law, official, practice), the official sources (FOPH/BAG, FSIO/BSV, FTA/ESTV, FOH/BWO, FSO/BFS, Fedlex) and, where there is one, the Monetina page that explains it. Optional topic filter.
- **Deductible 300 or 2500: break-even** (`tools.swiss_household_figu_deductible_breakeven.get`): Swiss basic health insurance for an adult: what CHF 300 and CHF 2,500 deductibles cost in a year (12 premiums + your costs up to the deductible + 10 % co-payment up to CHF 700) and from which health costs the CHF 300 deductible is cheaper. Same formula as Monetina's deductible calculator.
- **Example household budgets 2027** (`tools.swiss_household_figu_household_budget_benchmarks.get`): Monthly example budgets by household type: income, spending by group, total with and without rent, what is left, rent share and savings rate. Monetina's example budgets built on official figures (FOPH mean premium 2027, Serafe fee); not an official statistic.
- **Monetina calculator link with a computed result** (`tools.swiss_household_figu_calculator_url.get`): The address of one Monetina calculator with the given inputs filled in, for the user to open and check, and the result that page shows. It builds the address and reads the result, nothing else. The input schema lists every calculator with its input keys, their units and limits; keys left out keep the page's example values.
- **Search Monetina** (`tools.swiss_household_figu_search.search`): Finds the pages of monetina.ch that answer a question about money and the household in Switzerland: health insurance, premium reduction, pillar 3a, AHV, tax returns and withholding tax, wages, rent, moving, mortgages, budgets, debts. German, French, Italian or English; the results come in the language of the query. Read a result with fetch.
