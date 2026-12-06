# Citoyen

Official statistics for 19 countries and the EU: series, comparisons, rankings, release dates.

Hosted MCP server `https://citoyenapp.com/mcp`, listed in the official MCP registry as `com.citoyenapp/citoyen`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Citoyen** (`data.citoyen_search.search`): Find the official statistic behind a question on a country's economy or society (unemployment, inflation, growth, deficit, debt, wages, housing, crime, immigration, energy…) for 19 countries and the EU, plus related briefings and reform factsheets. Accepts keywords or a whole question, e.g. "youth unemployment Italy", "dette publique France", "why did the French deficit widen". Returns indicator codes and the countries that have a card for each.
- **Upcoming statistical releases** (`data.citoyen_get_release_calendar.get`): Next publications of the series Citoyen charts: official dates from the producer's calendar (Eurostat, ONS, Insee, Statistics Canada) or estimated windows from past release lags. Filter by country, indicator or theme. Next 30 days by default.
