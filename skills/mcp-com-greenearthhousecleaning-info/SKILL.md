# Green Earth House Cleaning

Eco-friendly house cleaning in Portland, OR: services, pricing, service areas, FAQs, quotes.

Hosted MCP server `https://mcp.greenearthhousecleaning.com/mcp`, listed in the official MCP registry as `com.greenearthhousecleaning/info`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the business overview** (`tools.info_get_overview.get`): Get Green Earth House Cleaning's key facts in one short document (llms.txt): service area, minimum charge, visit hours, recurring plan terms, phone number, quote link and a list of every page with a one-line summary. Use first, before any other tool.
- **List services** (`tools.info_list_services.get`): List the cleaning services Green Earth offers in Portland (recurring house cleaning, deep cleaning, move-out and move-in cleaning, maid service, office cleaning and more) as Markdown, with what each includes. Use to check whether they do a specific kind of cleaning.
- **Get pricing** (`tools.info_get_pricing.get`): Get Green Earth's published house cleaning prices in USD as Markdown: typical cost by home size and visit frequency, the minimum charge, what a standard clean covers and the fees outside the headline price. Use when a user asks what a cleaning costs.
- **Get service areas** (`tools.info_get_service_areas.get`): Get the list of cities and Portland neighborhoods Green Earth cleans in, and the nearby cities it does not serve, as Markdown. Use to check whether a user's address is inside the service area before suggesting a quote.
- **Get the FAQ** (`tools.info_get_faq.get`): Get Green Earth's FAQ page as Markdown: hours, minimums, cancellation and rescheduling terms, payment methods and fees, arrival window, and what crews will and won't clean. Use for any policy or how-it-works question.
- **Search the site** (`tools.info_search_site.search`): Search greenearthhousecleaning.com pages and blog posts by keyword (for example 'move out', 'pets' or 'Lake Oswego'). Returns up to 10 matches with title, type and URL. Use get_page with a result's path to read it.
