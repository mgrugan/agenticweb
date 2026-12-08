# Dominick Prevete: DSCR Lender Data

HMDA investor-lender data, DSCR glossary, loan programs and indicative rates. Business-purpose only.

Hosted MCP server `https://dominickprevete.com/api/mcp`, listed in the official MCP registry as `com.dominickprevete/dscr-lender-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Investor lenders, cross-state aggregate** (`data.dscr_lender_data_investor_lenders_aggregate.get`): Every HMDA filer across the 50 states and DC grouped by LEI and ranked by 2025 investor-property loan count, with the number of those 51 jurisdictions each filer reported in, the universe totals and the top-25 concentration share. The same computation https://dominickprevete.com/investor-property-lenders renders. A national aggregate.
- **HMDA methodology** (`data.dscr_lender_data_hmda_methodology.get`): How the investor-lender data is built: the filter definition, the server-side versus local filtering split, the vintage and retrieval date, the covered states, and the stated limitations an agent should attach to any figure it reports.
- **DSCR glossary lookup** (`data.dscr_lender_data_glossary_lookup.search`): Definitions from the DSCR and investor-loan glossary (26 terms). Pass a term to look it up (case-insensitive, partial matches accepted) or no argument to list every term. Definitions describe what a term is; none states a program parameter.
- **Loan programs** (`data.dscr_lender_data_loan_programs.get`): The National Loan Provider program set — dscr, dscr_cash_out, short_term_rental, dscr_5_10_unit, fix_and_flip, ground_up, rental_portfolio, bridge, commercial — each with the parameters its page already publishes, its starting rate from the site's single rate source with the as-of stamp, and the page URL. Where a page states no figure, the tool states no figure.
- **Rate ranges** (`data.dscr_lender_data_rate_ranges.get`): Indicative starting rate by program, from the site's single rate source, stamped with its as-of month (currently December 2026). These are the published ranges, not pricing on any deal.
- **About National Loan Provider** (`data.dscr_lender_data_about_national_loan_provider.get`): The entity answer: legal name, business model (it arranges, structures and places business-purpose financing across third-party lenders, and the lender that funds a loan makes the credit decision), business-purpose scope and the owner-occupied exclusion, address, phone, the states with published investor-lending data, and the canonical Person @id for the founder.
