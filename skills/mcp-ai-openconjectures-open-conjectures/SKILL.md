# Open Conjectures

587 CC0 human-biology hypotheses, 1,249 HGNC genes, PubMed citations & bench tests (no auth).

Hosted MCP server `https://openconjectures.ai/mcp`, listed in the official MCP registry as `ai.openconjectures/open-conjectures`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_conjectures** (`tools.open_conjectures_search_conjectures.search`): Search all live autonomous AI-generated human-biology hypotheses in Open Conjectures (CC0 1.0) by natural-language question, clinical/MeSH acronym (T2D, NSCLC, MASH, AD, RA), HGNC gene symbol/alias, PubMed PMID, biological field, literature status, or bench experiment.
- **list_fields** (`tools.open_conjectures_list_fields.get`): Return Open Conjectures catalog statistics, Zenodo DOI, license, all 16 biological fields with conjecture counts, and the top 3 ranked hypotheses in each field (or top 10 for a specific field).
- **get_comparison_benchmark** (`tools.open_conjectures_get_comparison_benchmark.get`): Retrieve the complete blind, order-swapped multi-model benchmark comparing Open Conjectures against Claude Conjectures (944 proposals, 2,243 blind cross pairs across 6,635 total pairs, exact binomial p-values, 95% CIs, and verbatim prompt).
- **get_provenance_and_audit** (`tools.open_conjectures_get_provenance_and_audit.get`): Verify whether a conjecture ID is live or retired by AutoAudit, inspect all 32 publicly retired tombstones with falsification proof, and retrieve the Ed25519-signed RFC-6962 Merkle provenance metadata.
- **get_bibtex_citation** (`tools.open_conjectures_get_bibtex_citation.get`): Generate ready-to-cite BibTeX, RIS, and plain-text academic citations for one conjecture ID (or the full Open Conjectures catalog with Zenodo DOI 10.5281/zenodo.25477841).
