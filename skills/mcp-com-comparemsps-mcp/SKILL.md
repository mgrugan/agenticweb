# CompareMSPs US Managed IT Pricing MCP

Compare 50 audited US MSPs, per-user/month 2026 budgets, co-managed IT costs, and contract checks.

Hosted MCP server `https://comparemsps.com/mcp`, listed in the official MCP registry as `com.comparemsps/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate 2026 US Managed IT (MSP) Budget** (`tools.mcp_calculate_msp_budget.get`): Calculate modeled 2026 US managed IT services (MSP) monthly, Year-1, and 3-year budgets across 4 tiers, 6 compliance scopes, and 50 US metros.
- **Audit MSP Proposal for 14 Hidden Fee Traps** (`tools.mcp_audit_msp_proposal.get`): Audit a vendor MSP quote against 14 real cost exclusions and contract traps, returning true effective $/user/mo, hidden annual cost delta, and risk score (0-100).
- **Filter 291 Live-Audited US MSP Providers** (`tools.mcp_match_msp_shortlist.get`): Filter 291 live-verified HTTP-200 US MSPs audited Dec 21, 2026 by region, state, pricing transparency, co-managed listing, security stack, or homepage compliance signals.
- **Compare BLS In-House IT vs. MSP Staffing TCO** (`tools.mcp_compare_inhouse_vs_msp.get`): Compare U.S. Bureau of Labor Statistics (BLS) May 2025 median IT salaries plus benefits load and retail tools against Fully Managed and Co-Managed MSP costs.
- **Estimate Managed SIEM & 24/7 SOC Cost (2027)** (`tools.mcp_estimate_siem_soc_cost.get`): Model monthly and annual Managed SIEM and 24/7 SOC/MDR spend by endpoint count, daily GB log ingestion, retention period (90d/365d/7yr), compliance scope, and platform (Microsoft Sentinel, Blumira, Arctic Wolf, CrowdStrike Next-Gen SIEM, Splunk, Rapid7).
- **Filter 23 Live-Audited US MSSP & Managed SOC Providers** (`tools.mcp_match_mssp_shortlist.get`): Filter 23 live HTTP-200 verified US MSSPs and 24/7 Managed SOC/MDR providers (audited Dec 21, 2026) by SIEM/EDR stack, compliance signal, or published pricing status.
