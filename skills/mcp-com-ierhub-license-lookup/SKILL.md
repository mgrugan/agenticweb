# IERhub Texas electrician license lookup

Look up Texas electrician licenses, renewal rules, TDLR forms and IERhub continuing education.

Hosted MCP server `https://ierhub.com/api/mcp`, listed in the official MCP registry as `com.ierhub/license-lookup`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List TDLR forms** (`search.license_lookup_list_forms.get`): List the Texas Department of Licensing and Regulation (TDLR) electrician forms: id, title, form number, when a person needs it, and the PDF address. Optional filter.
- **Get license counts** (`search.license_lookup_get_license_stats.get`): Counts of active licenses and licenses that expire within 3 months, by license type, from the daily Texas Department of Licensing and Regulation (TDLR) file pull.
- **Get the course offer** (`search.license_lookup_get_course_offer.get`): The IERhub 4-hour TDLR approved continuing education course for Texas electricians: name, hours, TDLR course number, prices and the page to buy it.
- **List license types** (`search.license_lookup_list_license_types.get`): The ten Texas electrician license types that IERhub holds renewal fees for: page slug, name, renewal fee and the lookup page.
