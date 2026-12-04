# Agent Audit Office

Looks up AAO's Grade A list of Base ERC-8004 agents. Not being listed does not mean untrustworthy.

Hosted MCP server `https://api.agentauditoffice.com/mcp`, listed in the official MCP registry as `com.agentauditoffice/ratings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List AAO Grade A agents** (`tools.ratings_list_grade_a.get`): List all agents on AAO's Grade A list in the latest report, ranked by independent payers. Not being on AAO's Grade A list does not mean an agent is untrustworthy. Read-only; data from AAO's published report.
- **Get the AAO report summary** (`tools.ratings_get_report_summary.get`): Get the aggregate figures of the latest AAO report: registered agents, grade counts, liveness, feedback contamination and independent x402 payments. Not being on AAO's Grade A list does not mean an agent is untrustworthy. Read-only; data from AAO's published report.
