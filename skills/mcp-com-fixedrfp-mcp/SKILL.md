# FixedRFP GovCon & Grant Proposal MCP

Estimate fixed-fee federal, SLED, and grant RFP pricing, Bid/No-Bid scores, and Section L/M.

Hosted MCP server `https://fixedrfp.com/mcp`, listed in the official MCP registry as `com.fixedrfp/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get FixedRFP Service Facts & Pricing** (`tools.mcp_get_fixedrfp_service_facts.get`): Return canonical FixedRFP fixed-fee packages ($2,950 SLED, $4,950/$3,950 Federal, $7,500 Rush/Complex, $1,450 Foundation Grant, $3,450 Federal/SBIR Grant), deliverables, payment terms, and non-contingency scope boundaries.
- **Estimate RFP Proposal Cost & Savings** (`tools.mcp_estimate_rfp_proposal_cost.get`): Calculate FixedRFP fixed-fee tier, turnaround, and cost savings vs. hourly GovCon proposal consultants ($150-$300/hr) and in-house SME effort.
- **Score RFP Bid / No-Bid Matrix** (`tools.mcp_score_bid_no_bid.get`): Evaluate a solicitation with FixedRFP's weighted 0-100 Bid / No-Bid decision matrix across past performance (25%), eligibility (20%), incumbent vulnerability (20%), margin (20%), and timeline (15%).
- **Get Section L/M Compliance Checklist** (`tools.mcp_get_section_lm_compliance_ch.get`): Return the structured Section L/M or solicitation compliance matrix checklist and pass/fail disqualification gates for federal, SLED, or grant submissions.
- **Search FixedRFP Guides** (`tools.mcp_search_fixedrfp_guides.search`): Search FixedRFP buyer guides, DoD/VA/DHS/DOE/GSA agency compliance guides, NAICS guides, industry playbooks, FY2026 benchmarks, and FAQs by keyword.
