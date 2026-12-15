# 42001 Desk ISO/IEC 42001 Readiness MCP

Estimate ISO/IEC 42001 budgets, map 38 Annex A controls, SOC 2/27001 reuse, and flat pricing.

Hosted MCP server `https://42001desk.com/mcp`, listed in the official MCP registry as `com.42001desk/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get 42001 Desk Service Facts & Pricing** (`places.mcp_get_42001desk_service_facts.get`): Return canonical 42001 Desk fixed pricing ($9,500 Starter Pack, $16,500 Complete 21-Day AIMS Sprint, $22,500 ISO 42001 + EU AI Act Annex IV Bundle, $3,500/yr refresh), registrar bands, and independence boundaries.
- **Estimate ISO/IEC 42001 Budget** (`places.mcp_estimate_iso_42001_budget.get`): Calculate deterministic Year-1 and 3-year ISO/IEC 42001 total cost combining 42001 Desk fixed readiness fees and independent ANAB/UKAS registrar Stage 1/2 and surveillance ranges.
- **Lookup ISO/IEC 42001 Annex A Controls** (`places.mcp_lookup_annex_a_controls.search`): Lookup all 38 ISO/IEC 42001:2023 Annex A controls across domains A.2 through A.10 with SOC 2 / ISO 27001 reuse status and required audit evidence artifacts.
- **Assess SOC 2 & ISO 27001 Control Reuse** (`places.mcp_assess_soc2_iso27001_reuse.get`): Compute domain-by-domain Annex A control reuse (Direct, Partial, Net-new out of 38 controls) for teams starting from SOC 2, ISO 27001, both, or neither.
- **Search 42001 Desk Guides** (`places.mcp_search_42001desk_guides.search`): Search all 42001 Desk guides, segment playbooks, Annex A documentation pages, calculators, and buyer FAQs by keyword.
