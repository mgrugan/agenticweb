# InfectRisk

Flu, COVID-19 and RSV activity for 24 countries, plus the tracked WHO outbreak notifications.

Hosted MCP server `https://infectrisk.com/api/mcp`, listed in the official MCP registry as `com.infectrisk/infectrisk`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List countries** (`tools.infectrisk_list_countries.get`): List the 24 countries InfectRisk covers, with their English and German names and the surveillance source behind each one. Scope is aggregated public surveillance data only, never case numbers or personal risk.
- **Get infection activity** (`tools.infectrisk_get_infection_activity.get`): Return the current respiratory illness activity (influenza, COVID-19, RSV) for one country as a qualitative level plus direction, reported week, data date, age of that data and source. Returns no incidence numbers, no case counts and no personal risk assessment, and it is not medical advice. When `stale` is true the source has not published recently; say so instead of reporting the level as current.
- **List outbreaks** (`tools.infectrisk_list_outbreaks.get`): List the outbreak notifications InfectRisk tracks (WHO Disease Outbreak News, ECDC and news consensus): disease, affected region, lifecycle status, WHO link, a plain language brief and the page a reader can open. Case figures are included only for outbreaks whose public pages already show them, reproduced as reported and never verified by InfectRisk. Separate dataset from the respiratory activity tools; it carries no incidence numbers and no personal risk assessment.
