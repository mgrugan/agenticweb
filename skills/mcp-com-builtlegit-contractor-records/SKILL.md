# Built Legit US Contractor Records

Read-only US state contractor licensing lookup across 27 jurisdictions and board rules. CC BY 4.0.

Hosted MCP server `https://builtlegit.com/mcp`, listed in the official MCP registry as `com.builtlegit/contractor-records`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_covered_states** (`search.contractor_records_list_covered_states.get`): List all covered US state licensing registries in Built Legit with record counts, active counts, official agency name, live agency lookup URL, and date read.
- **get_dataset_provenance** (`search.contractor_records_get_dataset_provenance.get`): Return Built Legit open-data provenance: Zenodo DOI 10.5281/zenodo.24617755, Hugging Face dataset, GitHub mirror, CC BY 4.0 license, and non-CRA compliance statement.
