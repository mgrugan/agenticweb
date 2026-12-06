# The Landing Company of Madison Park

Seattle engineering consultancy: services, guides, FAQs, and requests for a free 30-minute call.

Hosted MCP server `https://landingonmadison.com/mcp`, listed in the official MCP registry as `com.landingonmadison/landing-company`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About the firm** (`tools.landing_company_get_firm_overview.get`): What The Landing Company of Madison Park is, who it helps, who does the work, where it is based, and how to start.
- **Services** (`tools.landing_company_list_services.get`): The services the firm offers, each with the situations it fits and what the work involves. Optionally limit to AI training for small businesses, services for local small businesses, or services for companies and engineering teams.
- **How the firm works** (`tools.landing_company_get_approach.get`): How an engagement runs, from understanding the problem to handing the work back.
- **Frequently asked questions** (`tools.landing_company_get_faq.get`): Answers to common questions, including whether an independent consultant or a larger firm is the better fit.
- **Guides** (`tools.landing_company_list_guides.get`): Short practical guides the firm has written on difficult technology decisions. Returns each guide’s slug and the question it answers.
- **Read a guide** (`tools.landing_company_get_guide.get`): The full text of one guide, by slug from list_guides (a guide’s URL or title also works). Call with no slug to list the guides.
