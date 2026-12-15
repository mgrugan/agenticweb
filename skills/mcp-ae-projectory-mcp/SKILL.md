# Projectory

Find UAE off-plan developments and published property market research.

Hosted MCP server `https://mcp.projectory.ae/mcp`, listed in the official MCP registry as `ae.projectory/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Projectory Research Reports** (`search.mcp_list_research_reports.search`): List published Projectory Research on aggregate sales from Dubai Land Department (DLD) and Abu Dhabi Real Estate Centre (ADREC), newest first. Cite each report by its URL. Some reports include a downloadable aggregate dataset. Combined reports match both markets. Returns 10 reports by default and at most 50. Reports are informational, not financial or investment advice.
- **Suggest Projectory Search Terms** (`search.mcp_suggest_project_terms.get`): Resolve a partial emirate, area, developer or property type into filter slugs for search. For project names use search directly.
