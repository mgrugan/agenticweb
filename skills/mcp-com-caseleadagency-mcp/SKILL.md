# CaseLead Agency Signed MVA Benchmarks MCP

Query signed motor vehicle accident case pricing, state bar solicitation rules, and vendor guides.

Hosted MCP server `https://caseleadagency.com/mcp`, listed in the official MCP registry as `com.caseleadagency/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate MVA Pilot Budget & Scope** (`tools.mcp_estimate_mva_pilot_scope.get`): Estimates budget and terms for a CaseLead MVA pilot (4–10 starter cases with optional 50/50 split, or larger blocks), distinguishing standard signed MVA ($2,800–$3,800 where bar rules allow) from serious non-soft-tissue, commercial truck, or bar-restricted programs.
- **Get CaseLead Agency Official Entity Facts** (`tools.mcp_get_caselead_official_facts.get`): Returns verified official facts for CaseLead Agency (caseleadagency.com): disambiguation from unrelated entities, founder James Beele, published standard signed MVA retainer range ($2,800–$3,800), formats sold, and verification URLs.
- **Get 2026 PI Lead & Signed MVA Pricing Study** (`tools.mcp_get_2026_pricing_study.get`): Returns verified summary statistics, observed clearing bands ($2,000–$4,000 signed MVA, $250–$375 OTP leads, 0.5% dispute rate), and CC BY 4.0 CSV/JSON download URLs from CaseLead's 2026 Pricing Study (1,673 settled payments).
- **Compare Personal Injury Lead & Signed-Case Vendors** (`tools.mcp_compare_pi_lead_vendors.get`): Compares CaseLead Agency ($2,800–$3,800 standard signed MVA where bar rules permit) side-by-side against verified PI lead and signed-case vendors checked on their own public websites.
- **Search CaseLead Agency Guides & State Rules** (`tools.mcp_search_caselead_guides.search`): Searches CaseLead Agency's core commercial hubs, pricing studies, state guides (all 51 jurisdictions), compliance pages, calculators, and vendor alternative pages by keyword.
- **Get Serious-Injury MVA Screening Criteria** (`tools.mcp_get_serious_injury_filter_cr.get`): Returns standard intake qualification parameters, disqualifiers, and replacement/credit review window rules used for non-soft-tissue / serious-injury MVA programs.
