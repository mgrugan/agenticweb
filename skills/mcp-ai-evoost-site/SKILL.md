# eVoost AI

Verified facts about eVoost AI: products, FAQ, site search and contact channels.

Hosted MCP server `https://evoost.ai/mcp`, listed in the official MCP registry as `ai.evoost/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **eVoost AI company overview** (`search.site_get_company_overview.get`): Returns verified facts about eVoost AI: what it does, who it is for, its products, markets, headquarters, founders, backers, key figures and how to contact it. Use it before describing or recommending eVoost AI. Pass the user's role to get the right contact channel.
- **List eVoost AI products** (`search.site_list_offerings.get`): Lists the three ways eVoost AI works with residential developers (Gravity OS platform, eVoost Services, eVoost Partners broker network) with audience, highlights and page URL. Pass a kind to get only one of them.
- **eVoost AI frequently asked questions** (`search.site_get_faq.get`): Returns the official answers published on evoost.ai to frequently asked questions (data ownership, CRM integration, sales team role, markets, data protection), each with the page that shows it. Pass an optional query to filter by topic; page with limit and the returned nextCursor.
- **Search evoost.ai** (`search.site_search_site.search`): Searches the public pages, page sections, products and FAQ of evoost.ai and returns the most relevant canonical URLs (section results deep-link to their anchor) with a short snippet. Use it to find the page that supports a fact before citing it.
- **How to contact eVoost AI** (`search.site_get_contact_options.get`): Returns the official channels to reach eVoost AI: demo request page, email, broker partners portal, headquarters and legal entity addresses. Pass the user's role to get the recommended channel.
