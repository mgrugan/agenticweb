# IndiaInsurances

Every Indian insurance policy, clause by clause, with verbatim quotes. Free, no API key.

Hosted MCP server `https://indiainsurances.com/mcp`, listed in the official MCP registry as `com.indiainsurances/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_policies** (`developer.mcp_search_policies.search`): Find Indian insurance products by words in the name, insurer (slug), type of insurance (category slug from list_categories), line (life, health, general) or status (active, withdrawn). A UIN in q returns that product. Start here when you only have a name.
- **list_categories** (`developer.mcp_list_categories.get`): The types of insurance (health, critical illness, term life, ULIP, motor, home, travel...) with slugs and product counts. With category, the fields read for that type and what each means.
- **get_insurer** (`developer.mcp_get_insurer.get`): An insurer by slug (or all insurers without one): registration, type, claim and complaint record by year with source, claim and grievance contacts, and its products.
- **search_insurance_law** (`developer.mcp_search_insurance_law.search`): Indian insurance law: the Insurance Act, IRDAI regulations and master circulars, ombudsman rules. Without slug: the instruments, and with q the sections that hold the most of its words (each with its text and link); with slug, the instrument with all its sections and plain-language notes.
- **find_forms** (`developer.mcp_find_forms.search`): An insurer's forms: claim forms, complaint and grievance forms, service requests (nominee, refund, surrender, KYC) and proposal forms, with field counts and the original PDF. An unknown insurer is a bad_insurer error with suggestions.
- **list_guides** (`developer.mcp_list_guides.get`): Search IndiaInsurances research guides on Indian insurance rules, tax, claims and comparisons (0% GST, Cashless Everywhere, Ayushman Bharat 70+, consumables, modern treatments, MWP Act, Section 80D, Ombudsman, flagship plan comparisons, API/MCP).
