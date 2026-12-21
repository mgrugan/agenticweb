# com.benefitscreen/fpl-benefits-screener

Federal Poverty Level (FPL) % & SNAP/Medicaid/WIC/LIHEAP screener by BenefitScreen.

Hosted MCP server `https://benefitscreen.com/api/mcp`, listed in the official MCP registry as `com.benefitscreen/fpl-benefits-screener`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Screen FPL % & Benefit Program Tiers** (`tools.fpl_benefits_screene_screen_fpl_and_program_tiers.get`): Compute household Federal Poverty Level (FPL) percentage and screen general income thresholds for SNAP (130%), Medicaid (138%), LIHEAP (150%), and WIC (185%).
- **Search BenefitScreen Guides** (`tools.fpl_benefits_screene_search_guides.search`): Search BenefitScreen's live proprietary library of 1,000 published SNAP, Medicaid, LIHEAP, WIC, and state public benefits eligibility guides by keyword, state, or topic hub.
- **List BenefitScreen Knowledge Hubs** (`tools.fpl_benefits_screene_list_knowledge_hubs.get`): List all topic hubs and guide counts across BenefitScreen's 1,000-guide proprietary knowledge base.
