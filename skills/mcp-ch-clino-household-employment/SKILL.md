# Clino: Swiss household employment

Hiring plan with dates, cost, net wage, minimum wage and rules for Swiss household employment.

Hosted MCP server `https://clino.ch/mcp`, listed in the official MCP registry as `ch.clino/household-employment`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Checklist: employing household help in Switzerland** (`tools.household_employment_get_employer_guide.get`): Clino's one-page fact sheet for private households, as Markdown, in six languages: when the duties apply (from the first franc), which contributions are due and who pays them, the simplified procedure and its ceiling, minimum wage and working conditions, what happens without registration, and the six steps. Optionally adds one canton's registration route. Free to reuse under CC BY 4.0.
- **Official sources behind the figures** (`tools.household_employment_get_official_sources.get`): The federal and cantonal figures Clino uses, each with the official document, its URL, the date it was checked and, where recorded, the verbatim sentence that states the value: contribution rates, thresholds, minimum wages, BVG, board and lodging, sick-pay scales, Geneva au pair contract, IV assistance contribution. Use it to cite or verify a number.
- **Search Clino's household-employment documents** (`tools.household_employment_search.search`): Search Clino's documents on employing household help in Switzerland: one document per canton (compensation office, registration, contribution rates, minimum wage, family allowances, sick pay, sickness insurance), the employer fact sheet in six languages and every official figure with its source. Returns ids for fetch. Queries in any language; name the canton for canton rules.
