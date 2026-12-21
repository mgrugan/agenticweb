# Tremor Watch

How many market relationships stopped behaving this week: the Antevo Tremor Index, since 1997.

Hosted MCP server `https://api.antevo.ch/mcp/tremor/mcp`, listed in the official MCP registry as `ch.antevo/tremor-watch`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get tremor index** (`search.tremor_watch_get_tremor_index.get`): This week's Antevo Tremor Index, for the week that ended on Friday: the share of market pairs breaking (correlation two standard deviations from its own previous two years), how many times a normal Friday that is (the median week since 2001), its status (Calm, Elevated, High or Severe: the 75th, 90th and 97th percentiles since 2001), its rank among every Friday since 2001, and the split into links strengthening (moving closer) and weakening (coming apart). With it: each of the seven families against its own normal Friday, last week, the worst week on record, the value as first published, and a
- **Get tremor history** (`search.tremor_watch_get_tremor_history.get`): The Antevo Tremor Index over time, oldest first: each reading's week, level, how many times a normal Friday it was, its status (Calm, Elevated, High or Severe) and the split into strengthening and weakening, with the peak of the period. weeks is how many Fridays, 1 to 1600 (default 52; the record starts in 1997); until (YYYY-MM-DD) ends the period in that week instead of the latest, so weeks=78 with until=2009-06-30 is the 2008 crisis. every is week (default), month or quarter, one reading per period (its last Friday); more than 160 readings step up to months, then quarters.
