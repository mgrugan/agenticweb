# CertifiKit COI tools

Certificate of insurance tools: build subcontractor insurance requirements, check an ACORD 25.

Hosted MCP server `https://certifikit.ai/mcp`, listed in the official MCP registry as `ai.certifikit/coi-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Build contract insurance requirements** (`tools.coi_tools_build_insurance_requirements.get`): Recommends the insurance a general contractor should require of a subcontractor, or a property manager or HOA of a vendor: general liability, auto, umbrella and workers' comp limits, additional insured, waiver of subrogation and primary/non-contributory wording, scaled to the trade's risk and the contract size. Returns the reasoning for each limit, contract-ready exhibit text, and a requirements object that check_certificate accepts.
- **List requirement presets** (`tools.coi_tools_list_requirement_presets.get`): The ready-made insurance requirement sets check_certificate accepts as preset: a standard construction subcontractor and a property / HOA vendor, with every limit and endorsement spelled out.
- **Find certificate of insurance guides** (`tools.coi_tools_find_coi_guides.search`): Searches CertifiKit's plain-English guides on certificates of insurance: reading an ACORD 25, additional insured endorsements (CG 20 10), waiver of subrogation, subcontractor and HOA vendor insurance requirements, COI tracking. Returns titles, summaries and links to cite. Leave query empty to list the newest.
