# Devokr HR Data

Official HR and labour market statistics by country with sources, release dates and public holidays

Hosted MCP server `https://mcp.devokr.com/hr-data`, listed in the official MCP registry as `com.devokr/hr-data`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search HR indicators** (`data.hr_data_search_indicators.search`): Finds HR and labour-market indicators (unemployment, wages, employment, working hours, strikes, workplace injuries, inflation and more) from official publishers such as OECD, Eurostat, ILO, BLS, ONS and TÜİK, with Türkiye's provinces. Search in Turkish or English. Returns ids to pass to get_latest, get_series and compare_areas.
- **Upcoming data releases** (`data.hr_data_list_releases.get`): HR and labour-market data releases the publishers' own calendars announce (TÜİK, Eurostat, BLS, ONS and others), soonest first. source_url is the publisher's own link where its calendar gives one (ONS, İŞKUR, TCMB...); TÜİK, BLS and Eurostat calendars give none, so it is empty there.
- **Statutory HR amounts** (`data.hr_data_get_legal_values.get`): Amounts and limits employment law sets, as in force on a date: minimum wage, severance pay ceiling, notice periods, annual leave, overtime, income tax brackets and more, each with its legal basis in the official gazette. Available for Türkiye (TR) only for now. Give a topic to get the matching rules in full; without one, every rule comes as a short list.
