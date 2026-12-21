# Grafly

Data visualization tool with official statistics built in: World Bank, IMF, Eurostat and more.

Hosted MCP server `https://api.grafly.com/mcp`, listed in the official MCP registry as `com.grafly/grafly`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Grafly indicators** (`finance.grafly_search_indicators.search`): Use this when the user asks for official statistics about countries: GDP, inflation, unemployment, population, life expectancy, energy, CO2 emissions, defense spending. Finds the indicators Grafly holds (World Bank, IMF, Eurostat, EIA, Our World in Data, NATO and more) by plain words in English, Polish, Ukrainian or Russian, for example 'gdp per capita', 'inflacja' or 'ВВП'. A theme ('ukraine war', 'cost of living') also searches the statistics that measure it. Leave country names and years out of the words. Returns the indicator id that get_series, compare and chart_link take, with its unit, 
- **Options a chart type takes** (`finance.grafly_chart_options.get`): The keys chart_link's options take on a chart type, each with its meaning and the values it takes, and the inset rule ids. Call it before setting options.
- **List country groups** (`finance.grafly_list_groups.get`): The country groups get_series, compare and chart_link expand to their members (EU, NATO, G7, G20, BRICS, OECD, Visegrad, Baltics and more), each with its members and where the list comes from, and the World, regional and income totals they take as one place.
