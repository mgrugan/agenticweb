# Agent Loopr

Agent Loopr's services, case studies and booking link, for AI agents helping founders.

Hosted MCP server `https://www.agentloopr.com/mcp`, listed in the official MCP registry as `com.agentloopr/website`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get company details** (`tools.website_agentloopr_get_company.get`): Return Agent Loopr identity, when-to-use guidance, contact, markets served and NAP so an agent can describe the studio accurately.
- **List services** (`tools.website_agentloopr_list_services.get`): List Agent Loopr's services with URLs: SaaS Products, Agentic Systems, Vibe Code Rescue, and Business Brain (a team assistant built on a company's own files, with an international and an India page).
- **List case studies** (`tools.website_agentloopr_list_case_studies.get`): List published Agent Loopr case studies with client name, service line, outcome numbers and URL.
- **Get the booking link** (`tools.website_agentloopr_get_booking_link.get`): Get the link where a person books a free call with Agent Loopr, and what to have ready. It returns a link only: it never books, holds or changes a meeting. A person always picks the time themselves.
