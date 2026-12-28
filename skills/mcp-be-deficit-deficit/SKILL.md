# deficit.be

Belgium's public deficit, debt, interest, revenue and spending: official figures, with sources.

Hosted MCP server `https://deficit.be/mcp`, listed in the official MCP registry as `be.deficit/deficit`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Belgian public debt, right now** (`tools.deficit_get_debt_now.get`): Estimated Belgian general government debt at this instant, each adult's share, and the debt added since 1 January (the deficit.be live counter), with its method and sources.
- **Key figures on Belgian public finances** (`tools.deficit_get_key_figures.get`): Latest observed deficit, debt, interest, spending and revenue of Belgian general government, the deficit by level of government, European Commission forecasts, Planning Bureau projections, EU ranking, deficit targets missed, and who holds the debt. With sources.
- **Yearly series since 1995** (`tools.deficit_get_annual_series.get`): One yearly series on Belgian public finances, from 1995: observed values (Eurostat), then forecasts and projections, each point labelled with its kind. Indicators: deficit_pct_gdp, debt_pct_gdp, debt_eur_bn, debt_per_adult_eur, interest_eur_bn, interest_per_100_eur_spent, spending_pct_gdp, revenue_pct_gdp, revenue_eur_bn, spending_eur_bn, euro_area_spending_pct_gdp.
- **Where EUR 100 of public spending goes** (`tools.deficit_get_spending_breakdown.get`): Belgian general government spending by function (Eurostat COFOG, latest detailed year): each area and its groups, in EUR billion and in euros out of every EUR 100 spent, with notes on what each area contains. With sources.
- **Belgium and the 27 EU countries** (`tools.deficit_compare_eu_countries.get`): Deficit and public spending (% of GDP) and public debt per inhabitant for the 27 EU countries, the EU and the euro area, latest observed year (Eurostat). With sources.
- **Sources used by deficit.be** (`tools.deficit_list_sources.get`): Every source the site cites: institution, title and URL.
