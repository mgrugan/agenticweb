# Swiss Figures

Official Swiss figures: population, births, wages, hotel stays and recorded crime.

Hosted MCP server `https://fastnow.ch/figures/mcp`, listed in the official MCP registry as `ch.fastnow/swiss-figures`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Population of Switzerland, cantons and towns** (`travel.swiss_figures_get_population.get`): How many people live in Switzerland, a canton or a commune (town), with Swiss citizens, foreign nationals and their share. 2010 to the newest year; give from_year for a series with its change.
- **Births, deaths and migration** (`travel.swiss_figures_get_population_change.get`): Births, deaths, natural change, immigration, emigration, net migration, naturalisations and total change in a year, for Switzerland, cantons or communes, from 2011.
- **Wages by occupation** (`travel.swiss_figures_get_wages.get`): Gross monthly wages in Switzerland (median and the 10th, 25th, 75th and 90th percentile, full-time equivalent) by occupation group and large region, for everybody, women, men or an age band. Every two years from 2012. Occupations may be everyday words such as "nurse" or "software developer".
- **Hotel stays and guests' countries** (`travel.swiss_figures_get_hotel_stays.get`): Hotel overnight stays and arrivals in Switzerland or a canton by year from 2005, by guests' country of residence, and by month for the last years. For the running year it gives the months so far next to the same months a year earlier.
- **Police-recorded crime** (`travel.swiss_figures_get_recorded_crime.get`): Offences against the Swiss Criminal Code recorded by the police, how many were solved and the rate per 1,000 residents, for Switzerland or a canton, from 2009. All offences together or one such as "burglary", "theft", "fraud", "homicide".
- **Rank cantons or towns** (`travel.swiss_figures_rank_places.get`): Rank Swiss cantons or communes by population, share of foreign nationals, population growth, births, migration, hotel nights or recorded crime, highest or lowest first, with the value for Switzerland to compare.
