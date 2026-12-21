# Compound Signal

Chemistry tools for SMILES, molecular images, CAS lookup, similarity, descriptors and embeddings.

Hosted MCP server `https://www.compound-signal.com/mcp`, listed in the official MCP registry as `com.compound-signal.www/chemistry`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List embedding models and limits** (`search.chemistry_list_models.get`): Inspect model IDs, dimensions, revisions and devices before embedding or comparing SMILES. Returns batch and daily GPU limits without running inference. Limits are project totals, not remaining credits.
- **Find compounds by name or identifier** (`search.chemistry_lookup_compounds.search`): Search the local registry by name, indexed synonym or identifier. Exact identities take priority over partial names. All words must match for reordered name searches. Never approximate CAS, CID, formula or InChIKey. A formula can match several compounds. Use lookup_cas to validate a batch of CAS numbers.
- **Find substructures by SMARTS pattern** (`search.chemistry_search_substructures.search`): Find registry records containing one of 12 precomputed SMARTS motifs, ignoring chirality. Returns a page of links, total and next_offset. Use find_similar_compounds to rank whole structures or the browser editor for custom SMARTS.
