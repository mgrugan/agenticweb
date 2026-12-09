# Нишка – отворен слой

Checked Bulgarian public-service facts, legal deadlines and official documents, with sources.

Hosted MCP server `https://nishka.app/mcp`, listed in the official MCP registry as `app.nishka/nishka`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Търсене в Основа** (`tools.nishka_search_osnova.search`): Search Основа, checked facts about Bulgarian public services (institutions, offices, contacts, procedures, fees, where to report a problem), for Plovdiv, Sofia, Varna and Burgas. Query in Bulgarian works best. Every fact has its official source and the date it was checked; cite them.
- **За Основа** (`tools.nishka_about_osnova.get`): What Основа covers: cities, counts, licence (CC BY 4.0), how to cite it and when it was last checked.
- **Срок: календар за година** (`tools.nishka_srok_year.get`): Every non-working weekday and every working Saturday in a year in Bulgaria (2020–2099), with the legal basis.
- **Търсене в Извор** (`tools.nishka_search_izvor.search`): Search Извор, an index of Bulgarian primary official sources (e.g. the State Gazette, municipal council decisions, public procurement notices). Returns the official record's title, issuer, number, date and official URL. Cite the official URL, not Извор; the excerpt is for orientation only.
- **За Извор** (`tools.nishka_about_izvor.get`): Which sources Извор covers, how many records each has, and when each was last collected.
