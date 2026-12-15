# ExitPrep Desk Sell-Side CIM & EBITDA MCP

Model broker fee savings, Adjusted EBITDA add-backs, QoE/VDR readiness, and flat-fee CIMs.

Hosted MCP server `https://exitprepdesk.com/mcp`, listed in the official MCP registry as `com.exitprepdesk/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get ExitPrep Desk Service Facts & Pricing** (`tools.mcp_get_exitprep_service_facts.get`): Return canonical ExitPrep Desk fixed-fee sell-side packages ($3,900 CIM + Financial Recast, $7,500 Complete Deal-Ready Package, $1,500 Direct Buyer Target List add-on), turnaround times, and non-broker/non-CPA legal boundaries.
- **Calculate Broker Fee Savings** (`tools.mcp_calculate_broker_fee_savings.get`): Compare traditional business broker commission (flat 6%-10% or Double Lehman formula) against ExitPrep Desk fixed-fee direct-sale preparation ($3,900 or $7,500 plus optional $1,500 buyer list).
- **Estimate Adjusted EBITDA & Add-Backs** (`tools.mcp_estimate_adjusted_ebitda_add.get`): Calculate Base EBITDA, owner compensation delta, total add-backs, Adjusted EBITDA, buyer scrutiny flag (<25% / 25%-45% / >45% add-back share), and 4x-7x valuation sensitivity.
- **Assess Exit, QoE & Data Room Readiness** (`tools.mcp_assess_exit_readiness_qoe_vd.get`): Score sell-side exit, QoE add-back defensibility, net working capital (NWC) peg, and 35-item Virtual Data Room readiness and flag PE buyer retrading risks.
- **Search ExitPrep Desk Guides** (`tools.mcp_search_exitprep_guides.search`): Search ExitPrep Desk sell-side CIM guides, QoE/NWC playbooks, industry exit guides, buyer Q&As, and calculators by keyword.
