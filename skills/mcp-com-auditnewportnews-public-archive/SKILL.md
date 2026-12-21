# Audit Newport News Public Archive

Search Newport News public records, officials, reporting and case evidence with source citations.

Hosted MCP server `https://www.auditnewportnews.com/data/mcp/`, listed in the official MCP registry as `com.auditnewportnews/public-archive`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cross_reference_spending** (`media.public_archive_cross_reference_spending.get`): Connect reviewed payments to cited entities, purchase orders, agreements or Council actions in two cases. Keep payer legs and financial stages separate. This is a selection of public evidence.
- **archive_manifest** (`media.public_archive_archive_manifest.get`): Get the current release ID, coverage and reuse terms. Start here before release-pinned lookups. This does not search records.
- **search_archive** (`media.public_archive_search_archive.search`): Search the dated archive by keyword or phrase. Pass query and optionally collection, release and page. Unfiltered searches also resolve typed SCC IDs and parcel numbers, find exact UPCs or City project numbers such as City Project 116, and separately cite reviewed financial evidence for an exact solicitation ID or supported Trail757, Warwick, NOODLE, or Menchville question. Set include_live on page one for separate matches in current document titles and dates outside this edition. Set include_passages to search approved passages and replay their locator_args. Unfiltered or claims searches also
- **resolve_entity** (`media.public_archive_resolve_entity.get`): Find candidate IDs for a person, business, organization or place by name, address or exact ID. Use UPC 119824, City Project 116 or an exact project ID for profile_url, source_url and network next_args. Use SCC S5539087 or Parcel 050000380 for exact dated identifier lookup, or Vendor account 28431 to open an exact published City account, not its company. Exact archive case IDs, reviewed payment IDs and their exact reviewed City register IDs also resolve. Vendor results include a canonical_id and ready-to-use next_args. Preserve ambiguous matches; a name alone is not proof of identity. Pass a se
- **list_police_categories** (`media.public_archive_list_police_categories.get`): Get broad category IDs and official offense labels for query_police_reports. Returns the catalog edition, date window, and persisted refresh status.
