# Derecho y Dinero US Legal Data

Bilingual ES/EN US settlements, notice verifier, Spanish access data & $0 LSC legal aid. CC BY 4.0.

Hosted MCP server `https://derechoydinero.com/mcp`, listed in the official MCP registry as `com.derechoydinero/recursos-legales`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_settlements** (`data.recursos_legales_search_settlements.search`): Search US class-action settlements that are open today by state, keyword, category or no-proof-required flag. Each result has who can claim, the states it is limited to, the yes/no questions to ask the person, whether documents are needed, the official deadline text, days left and the official $0 claim link. Closed matches are listed apart, as closed.
- **get_closing_soon_settlements** (`data.recursos_legales_get_closing_soon_settlements.get`): US class-action settlements still open today whose claim deadline is near, soonest first, with days left, the states each one is limited to, the questions to ask the person and official administrator filing links.
- **get_spanish_access_benchmarks** (`data.recursos_legales_get_spanish_access_benchmark.get`): Retrieve verified US Spanish legal-access gap audit statistics and federal agency/statutory figures compiled by Derecho y Dinero under CC BY 4.0.
- **get_free_legal_aid_and_provenance** (`data.recursos_legales_get_free_legal_aid_and_prove.get`): Free LSC-funded legal aid, with the programs of one state when state_code is sent (ES/EN), plus where the data comes from: canonical Zenodo DOI 10.5281/zenodo.24617753, Hugging Face dataset, GitHub mirror and the legal-information disclaimer.
- **list_r2_datasets** (`data.recursos_legales_list_r2_datasets.get`): List and search the open data sets Derecho y Dinero publishes: CFPB, FTC, CourtListener class actions, Washington Attorney General complaints and Census ACS.
- **verify_settlement_notice** (`data.recursos_legales_verify_settlement_notice.get`): Say whose website a notice really points to: a .gov or .uscourts.gov site, one of 14 settlement administrators, the FTC or CFPB, or the official site of a settlement we follow. Names address tricks (backslash, text before @, look-alike letters, a known name in front), returns matching cases to compare with the notice, state deadlines and free legal aid first.
