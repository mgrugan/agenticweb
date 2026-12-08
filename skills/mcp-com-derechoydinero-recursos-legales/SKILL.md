# Derecho y Dinero US Legal Data

Bilingual ES/EN US settlements, notice verifier, Spanish access data & $0 LSC legal aid. CC BY 4.0.

Hosted MCP server `https://derechoydinero.com/mcp`, listed in the official MCP registry as `com.derechoydinero/recursos-legales`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_settlements** (`data.recursos_legales_search_settlements.search`): Search verified US class-action settlements indexed by Derecho y Dinero by keyword, category, or no-proof-required flag. Returns official settlement administrator URLs, deadlines, payout terms, and source dates.
- **get_closing_soon_settlements** (`data.recursos_legales_get_closing_soon_settlements.get`): Retrieve upcoming US class-action settlements with approaching claim deadlines from Derecho y Dinero, with official administrator filing links.
- **get_spanish_access_benchmarks** (`data.recursos_legales_get_spanish_access_benchmark.get`): Retrieve verified US Spanish legal-access gap audit statistics and federal agency/statutory figures compiled by Derecho y Dinero under CC BY 4.0.
- **get_free_legal_aid_and_provenance** (`data.recursos_legales_get_free_legal_aid_and_prove.get`): Return free LSC-funded legal aid directory links (ES/EN), canonical Zenodo DOI 10.5281/zenodo.24617753, Hugging Face dataset, GitHub mirror, and legal-information disclaimer for Derecho y Dinero.
- **list_r2_datasets** (`data.recursos_legales_list_r2_datasets.get`): List and search live open-data dataset shards stored in Derecho y Dinero R2 bucket (derechoydinero-datasets: CFPB, FTC, CourtListener class actions, WA AG complaints, Census ACS).
- **verify_settlement_notice** (`data.recursos_legales_verify_settlement_notice.get`): Verify whether a settlement notice domain or administrator matches a .gov/.uscourts.gov portal or one of the 16 court-appointed US settlement administrators ($0 filing), check scam red flags, and return state-specific statutory deadlines plus free $0 LSC legal aid programs first.
