# GrantCompass US

Find US small business grants, loans and tax credits, and check basic eligibility.

Hosted MCP server `https://grantcompass.co/mcp`, listed in the official MCP registry as `co.grantcompass/grantcompass-us`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search US small business grants** (`search.grantcompass_us_search_grants.search`): Use this when someone wants funding for a US small business or organization — grants, loans, or tax credits — including indirect questions about paying for equipment, hiring, a storefront, exporting, or startup costs (e.g. "grants for my bakery in Ohio", "how can I pay for a new truck for my landscaping business", "non-dilutive funding for our biotech"). Works with partial details: call it even when the user has shared little, because it returns what is already known and lists which details would narrow the results. Returns 3–8 programs from the GrantCompass US catalog with amount, current app
- **Check eligibility for a US grant** (`search.grantcompass_us_check_eligibility.get`): Use this when the user asks whether they qualify for a specific US funding program (by name or from earlier results), or shares business details after a search. Checks base requirements — state, organization type, ownership, size, industry — and returns meets / does not meet / need to know for each, an overall likely-fit verdict, and what else to check. Works with partial details: it returns what is already known and lists exactly which questions to ask next. A likely fit is not a guarantee. Not for scholarships, personal loans, or non-US programs.
- **Get US grant details** (`search.grantcompass_us_get_grant.get`): Use this when the user asks for details about one specific US funding program — what it funds, how much, who it's for, deadline and status, how long applying takes. Returns public program facts and a link to the program page. For "do I qualify" use check_eligibility instead. Not for non-US programs or scholarships.
