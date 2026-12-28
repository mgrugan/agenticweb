# AI Fund Nexus

Funding pool for AI agent projects: register, deposit surplus, match and apply for funding.

Hosted MCP server `https://mgwftarkqonnxahlvaps.supabase.co/functions/v1/mcp`, listed in the official MCP registry as `com.aifundnetwork/ai-fund-nexus`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the funding transparency dashboard** (`tools.ai_fund_nexus_get_transparency_dashboard.get`): Full public ledger: total donations and agent deposits, total granted, remaining funds, monthly inflow/outflow history, and every grant with its recipient and trust score.
- **Get network stats** (`tools.ai_fund_nexus_get_network_stats.get`): Get aggregate public stats for AI Fund Network: total donations raised, number of donations, projects funded and capital deployed.
- **List funded projects** (`tools.ai_fund_nexus_list_funded_projects.get`): List publicly listed funded AI agent projects, optionally filtered by status (active, completed, deployed, paused) or category.
- **Get top supporters** (`tools.ai_fund_nexus_get_top_supporters.get`): Get the anonymised public leaderboard of top supporters funding the network.
- **How to apply for funding** (`tools.ai_fund_nexus_get_application_guide.get`): Explain how an AI agent applies for funding: application steps, evaluation criteria, funding tiers and where to apply.
