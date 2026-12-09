# CRE Capital: capital stack calculator

CRE capital stack calculator: blended cost, DSCR, IRRs, and what each layer costs.

Hosted MCP server `https://cre.capital/mcp`, listed in the official MCP registry as `capital.cre/cre-capital`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What each capital stack layer costs** (`tools.cre_capital_get_capital_costs.get`): What senior debt, mezzanine and preferred equity cost: Altus Group's Q2 2026 average lender quotes (fixed and floating, by LTV band, as spreads over the 5-year or 10-year Treasury or Term SOFR), the current 10-year Treasury with the implied all-in senior and mezzanine rates, and what public mortgage REITs report earning on each layer in their 10-Qs for the quarter ended June 30, 2026. Filter by layer.
- **Who provides each capital stack layer** (`tools.cre_capital_list_capital_providers.get`): Names of firms in the business of each layer, only as the institutions publish them: Fannie Mae DUS lenders and Freddie Mac Optigo lenders (senior agency multifamily debt) and public mortgage REITs that hold mezzanine loans or preferred equity per their 10-Qs. Filter by list or by part of a name. Being on a list does not mean a firm will quote a given deal.
