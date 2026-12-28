# Chemical Century CC Intelligence

Chemical Century CC Intelligence: regulatory & hazard data for 38,786 chemicals, US/UK/EU/CA.

Hosted MCP server `https://chemicalcentury.com/mcp/intelligence`, listed in the official MCP registry as `com.chemicalcentury/cc-intelligence`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **resolve_chemical_identity** (`data.cc_intelligence_resolve_chemical_identity.get`): Resolve a chemical name, synonym, CAS (check digit validated), EC number, InChIKey, PubChem CID ('CID 241' or a 3+ digit number) or EU food additive E-number ('E330', 'E 330') to CC Intelligence records. Status: exact / ambiguous / unmatched / invalid. Unmatched names may return suggestions, which are NOT matches. Every result includes an attribution block (publisher, dataset version, canonical URL, recommended citation, sources); please cite it.
- **search_by_regulation** (`data.cc_intelligence_search_by_regulation.search`): Reverse search: chemicals on a given regulatory list (e.g. eu-reach-annex17, ca-cepa-sch1, epa-epcra-313), optionally one REACH entry number or E-number. Keyset-paginated. Only exact-identifier matches are listed. Every result includes an attribution block (publisher, dataset version, canonical URL, recommended citation, sources); please cite it.
- **get_intelligence_changes** (`data.cc_intelligence_get_intelligence_changes.get`): Incremental changelog. category: regulations|hazards|identifiers|evidence|schema|evidence_enrichment|identifier_correction (optional). Each item has change_class and substantive: schema, evidence_enrichment and identifier_correction items are format/enrichment/correction records (substantive false), never new regulatory or scientific findings; pass substantive_only true to leave them out. Use recorded_since for 'what did CC Intelligence add since date X'; since/effective_since filter on the agency effective date. Every result includes an attribution block (publisher, dataset version, canonical
