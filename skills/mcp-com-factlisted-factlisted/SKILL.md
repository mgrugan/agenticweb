# Factlisted checked facts

Read-only checked facts on dental and vet practices: advertised prices with sources, online booking.

Hosted MCP server `https://factlisted.com/mcp`, listed in the official MCP registry as `com.factlisted/factlisted`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search practices** (`tools.factlisted_search_practices.search`): Find dental or vet practices in Factlisted's checked directory by name, street, postcode or area, optionally only those that publish prices or run an online booking system. Returns short records with the Factlisted page URL; use get_practice for prices and register details.
- **Get city facts** (`tools.factlisted_get_city_facts.get`): The hand-checked and directory figures Factlisted publishes for a city and sector, each with its base (the group it describes), date and 95% confidence interval where one applies, plus definitions.
- **List coverage** (`tools.factlisted_list_coverage.get`): Cities and sectors covered, how many practices each has, what is published (price policy), the treatment/service ids, and the last-checked dates.
