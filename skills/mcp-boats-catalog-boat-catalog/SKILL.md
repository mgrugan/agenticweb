# Boat Catalog (catalog.boats)

Find boat specifications by model and variant, check listings and compare marina limits.

Hosted MCP server `https://catalog.boats/mcp`, listed in the official MCP registry as `boats.catalog/boat-catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a boat** (`shopping.boat_catalog_find_boat.search`): Search by make and model, alias or year. Tolerates misspellings and extra words. Check match before using a result. close means no catalog name matched exactly. Use get_boat for specifications.
- **Look up a windlass kit** (`shopping.boat_catalog_lookup_gypsy_kit.search`): Historical Lewmar V700 (manualIssue "2" or "8"), Pro-Series and Pro-Fish 700/1000 references. Ask for the nameplate or owner record and exact chain specification. Never confirm fit or a current part number.
- **Resolve a boat** (`shopping.boat_catalog_resolve_boat.get`): Resolve a boat mention to catalog candidates using make/model text with optional year (1800–2100) and measurements. Flags ambiguity and year or dimension mismatches, and never guesses an unspecified variant. Do not send an unlabelled, moorage or with-fittings length as loaMm unless the catalog figure has the same basis.
