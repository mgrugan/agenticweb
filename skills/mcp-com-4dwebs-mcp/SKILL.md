# 4D Webs

Public MCP server for 4D Webs, a Jacksonville web design, SEO and AI agency.

Hosted MCP server `https://4dwebs.com/mcp`, listed in the official MCP registry as `com.4dwebs/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get 4D Webs company info** (`tools.mcp_get_company_info.get`): Returns public details about 4D Webs: name, founder, address, phone, email, hours, areas served and profiles.
- **List 4D Webs services** (`tools.mcp_list_services.get`): Lists the services and products 4D Webs offers, with a short summary and page URL for each. Optional category filter: marketing, web, creative, ai, software, free-tool.
- **List 4D Webs projects** (`tools.mcp_list_projects.get`): Lists websites 4D Webs built for clients, the Loppee portfolio, and case studies. Optional type filter: client-site, portfolio, case-study.
- **Get 4D Webs plans** (`tools.mcp_get_plans.get`): Returns plans for Business tools (public prices) or 4DWEBS AI (package names and features; pricing is shown after a short registration). product: business_tools or 4dwebs_ai. Omit product to get both plus the note on marketing service pricing.
- **Get 4D Webs contact options** (`tools.mcp_get_contact_options.get`): Returns how to contact 4D Webs: phone, email, WhatsApp, address, hours, and links to the contact, free strategy session, quote and signup pages.
