# Audit Newport News Public Archive

Search Newport News public records, officials, reporting and case evidence with source citations.

Hosted MCP server `https://www.auditnewportnews.com/data/mcp/`, listed in the official MCP registry as `com.auditnewportnews/public-archive`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **archive_manifest** (`media.public_archive_archive_manifest.get`): Discover the current release, collection counts, canonical URLs, available downloads and reuse terms.
- **search_archive** (`media.public_archive_search_archive.search`): Search the published Newport News archive by topic or name. A page returns up to limit items per matching collection; use next-page links with the same release.
- **resolve_entity** (`media.public_archive_resolve_entity.get`): Resolve a public entity ID, label, reviewed alias or canonical ANN employee profile URL. Generated name variants suggest candidates, not mergers. Keep every distinct ID in ambiguous results; possible_name is never confirmation. Cite the matching source.
- **get_entity_network** (`media.public_archive_get_entity_network.get`): Search public Newport News objects by query, browse without a query, or supply entity_id and depth (default 1) for a graph of cited connections in both directions. nodes list id, name and type, plus profile_url for supported Directory identities; edges list source, target, relationship_type and evidence_url. When truncated, call again with a returned continuation and the same edition and release. Each object includes its stable id, source type and label, and a classification with classId, classLabel and typeLabel for display. For one shortest evidence-backed path, supply both entity_id and tar
- **list_police_categories** (`media.public_archive_list_police_categories.get`): Discover general category IDs and specific NNPD report labels in the current police catalog. Use a category ID or exact specific label with query_police_reports.
- **query_police_reports** (`media.public_archive_query_police_reports.search`): Browse public police reports by general category ID, specific offense, precinct and inclusive occurrence dates. With dates omitted, searches the catalog period. Returns distinct report totals, mapped totals, and a page including reports without map points.
