# Audit Newport News Public Archive

Search Newport News public records, officials, reporting and case evidence with source citations.

Hosted MCP server `https://www.auditnewportnews.com/data/mcp/`, listed in the official MCP registry as `com.auditnewportnews/public-archive`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cross_reference_spending** (`media.public_archive_cross_reference_spending.get`): Connect reviewed payments to cited entities, purchase orders, agreements or Council actions in two cases. Keep payer legs and financial stages separate. This is a selection of public evidence.
- **archive_manifest** (`media.public_archive_archive_manifest.get`): Get the current release ID, coverage and reuse terms. Start here before release-pinned lookups. This does not search records.
- **search_archive** (`media.public_archive_search_archive.search`): Start here for plain questions. Search the dated archive by keyword or phrase. Unfiltered page one adds reviewed passages, current titles and separately labeled case suggestions. Set include_live or include_passages to false to skip those supplements. Follow timeline next_args to get_evidence. Use lookup_public_record for exact live titles or URLs and resolve_entity for names, vendor accounts and typed IDs.
- **resolve_entity** (`media.public_archive_resolve_entity.get`): Find candidate IDs from names, addresses, SCC IDs, parcels, UPCs or vendor accounts. Keep ambiguous identities separate. Copy next_args or pass a selected collection and ID to get_profile. Use get_entity_network for relationships.
- **list_police_categories** (`media.public_archive_list_police_categories.get`): Get broad category IDs and official offense labels for query_police_reports. Returns the catalog edition, date window, and persisted refresh status.
