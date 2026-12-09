# In Motion Marketing

B2B marketing agency In Motion Marketing: services, pricing, case studies and booking (read-only).

Hosted MCP server `https://mcp.inmotionmktg.com/mcp`, listed in the official MCP registry as `com.inmotionmktg/agency-info`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`tools.agency_info_list_services.get`): List every service In Motion Marketing offers (SEO, paid ads, content, HubSpot, RevOps, web design, graphic design, app development and their sub-services) with a one-line summary and the URL of each page, as Markdown. Use to check whether the agency does a specific kind of B2B marketing work.
- **Get pricing** (`tools.agency_info_get_pricing.get`): Get In Motion Marketing's current plans and prices (Advisory, Growth and Scale) in USD as Markdown, with what each plan includes, the terms and who each plan fits. Use when a user asks what the agency costs or which plan suits them.
- **List case studies** (`tools.agency_info_list_case_studies.get`): List In Motion Marketing's published client results and case studies as Markdown, with the client, the work and the outcome, and links to each case study. Use when a user asks for proof, examples or results.
- **Search the site** (`tools.agency_info_search_site.search`): Search inmotionmktg.com pages and blog posts by keyword. Returns up to 10 matches with title and URL. Use get_page to read a result.
- **Get the strategy call link** (`tools.agency_info_get_strategy_call_link.get`): Get the link to book a free 20-minute strategy call with In Motion Marketing. Use when a user wants to talk to the agency, get a quote or start a project. Returns a URL the user opens to pick a time; this tool books nothing.
