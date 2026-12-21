# IERhub Texas electrician license lookup and cosmetology courses

Texas electrician license lookup, renewal rules, TDLR forms, electrician and cosmetology courses.

Hosted MCP server `https://ierhub.com/api/mcp`, listed in the official MCP registry as `com.ierhub/license-lookup`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List TDLR forms** (`search.license_lookup_list_forms.get`): List the Texas Department of Licensing and Regulation (TDLR) forms of the electrician program and of the barbering and cosmetology program: id, title, form number, program, when a person needs it, and the PDF address. Optional filters.
- **Get license counts** (`search.license_lookup_get_license_stats.get`): Counts of active licenses and licenses that expire within 3 months, by license type, from the daily Texas Department of Licensing and Regulation (TDLR) file pull.
- **Get the course offer** (`search.license_lookup_get_course_offer.get`): Every IERhub TDLR approved continuing education course that is for sale, for Texas electricians and Texas barber and cosmetology license holders: name, hours, TDLR course number, prices and the page to buy it, in the field courses. The top-level fields hold the electrician 4-hour course, and barberCosmetologyCourses holds the two barber and cosmetology courses, for older clients.
- **List license types** (`search.license_lookup_list_license_types.get`): The 18 Texas license types that IERhub holds renewal fees for, 10 electrician types, Class A Barber and 7 cosmetology types: page slug, name, trade, renewal fee, CE hours and the lookup page.
