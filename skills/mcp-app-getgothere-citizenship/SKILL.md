# GoThere Citizenship by Descent

Citizenship by descent (Ireland, Canada) plus sourced visa rules for Americans moving abroad.

Hosted MCP server `https://getgothere.app/mcp`, listed in the official MCP registry as `app.getgothere/citizenship`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List citizenship by descent pathways** (`tools.citizenship_list_pathways.get`): List the citizenship-by-descent pathways this server can evaluate. Returns each supported pathway with its summary, official sources and verification date. Countries marked 'planned' have no rules implemented yet and are listed so their status is clear.
- **Get residence visa options** (`tools.citizenship_get_visa_options.get`): Residence visas GoThere has researched for Americans moving abroad. Covers Spain, Ireland, Italy, Mexico and Portugal today. Each option carries the income threshold, fees, processing time, years to permanent residence and citizenship, each with its source URL and the date it was last checked. Args: country: Optional ISO alpha-2 code or English name, e.g. 'es' or 'Spain'. category: Optional 'digitalNomad', 'passiveIncome' or 'work'.
- **Get recent visa rule changes** (`tools.citizenship_get_rule_changes.get`): Recent changes to visa and residence rules that GoThere has verified. Newest first. Each entry has the old and new value and the official source. Args: country: Optional ISO alpha-2 code or English name. since: Optional date; only changes on or after it are returned. limit: Maximum entries, 1 to 100. Default 20.
