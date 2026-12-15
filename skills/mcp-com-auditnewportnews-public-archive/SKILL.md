# Audit Newport News Public Archive

Search Newport News public records, officials, reporting and case evidence with source citations.

Hosted MCP server `https://www.auditnewportnews.com/data/mcp/`, listed in the official MCP registry as `com.auditnewportnews/public-archive`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **archive_manifest** (`media.public_archive_archive_manifest.get`): Get the current release ID, coverage, reuse terms and checksums for JSON and SQLite downloads. Start here before release-pinned lookups. This does not search records.
- **search_archive** (`media.public_archive_search_archive.search`): Search the dated archive by keyword or phrase. Pass query and optionally collection, release and page. Unfiltered searches also resolve typed SCC IDs and parcel numbers, find exact UPCs, and separately cite reviewed financial evidence for an exact solicitation ID or supported Trail757, Warwick, NOODLE, or Menchville question. Set include_passages to search approved passages and replay their locator_args. Unfiltered or claims searches also find published timeline events by event or case wording; copy their next_args to get_evidence. For an exact title, ID or URL in the live library, use lookup_
- **resolve_entity** (`media.public_archive_resolve_entity.get`): Find candidate IDs for a person, business, organization or place by name, address or exact ID. Use SCC S5539087 or Parcel 050000380 for exact dated identifier lookup, or Vendor account 28431 to open an exact published City account, not its company. Exact archive case IDs, reviewed payment IDs and their exact reviewed City register IDs also resolve. Vendor results include a canonical_id and ready-to-use next_args. Preserve ambiguous matches; a name alone is not proof of identity. Pass a selected collection and ID to get_profile or a graph ID to get_entity_network.
- **list_police_categories** (`media.public_archive_list_police_categories.get`): Get broad category IDs and official offense labels for query_police_reports. Returns the catalog edition, date window, and persisted refresh status.
- **query_police_reports** (`media.public_archive_query_police_reports.search`): Find reports by occurrence date, category ID, exact offense or precinct. Returns distinct report and mapped counts, including reports without a map point. Group counts overlap and omit the group filter itself. Follow next_offset when present.
