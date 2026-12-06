# AIAgentCycle

Read-only facts on AIAgentCycle: n8n automation, AI agents, integrations, prices, cases (NL/EN).

Hosted MCP server `https://mcp.aiagentcycle.com/mcp`, listed in the official MCP registry as `com.aiagentcycle/aiagentcycle`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AIAgentCycle company profile** (`tools.aiagentcycle_get_company_profile.get`): Who AIAgentCycle is: summary, legal name, location, founder, focus and approach. lang is nl or en. facts_verified tells whether the key facts still appear on the About page.
- **AIAgentCycle services and prices** (`tools.aiagentcycle_list_services.get`): All public services and maintenance packages with indicative prices (excl. VAT, business clients). Each price carries price_verified: true if it still appears verbatim on the live pricing page.
- **Search the AIAgentCycle website** (`tools.aiagentcycle_search_knowledge_base.search`): Ranked full-text search over every page, solution, sector page, case, integration and article of aiagentcycle.com. Any word may match; documents matching more words rank higher. lang is nl or en. type optionally narrows to: article, page, integration, case, solution, sector. query max 100 chars, limit 1-10. Each hit has an id for get_document and the source url.
- **List AIAgentCycle pages** (`tools.aiagentcycle_list_documents.get`): Catalogue of the website: id, type, title, url, last-modified date and a one-line summary per document. lang is nl or en. type optionally narrows to: article, page, integration, case, solution, sector.
- **Systems AIAgentCycle integrates** (`tools.aiagentcycle_list_integrations.get`): The integrations catalogue of aiagentcycle.com (190 systems): name, status, domain, category, description, open-source license and a detail-page url where one exists. Status: productie = already running in production at AIAgentCycle or a client; standaard = n8n has a built-in node; maatwerk = custom via API, export, database or screen automation. Filters: query (name or text, max 100 chars), domain (administratie, verkoop, samenwerken, data), status, open_source. lang is nl or en. A system that is not listed can usually still be connected through one of those four routes.
- **AIAgentCycle FAQ** (`tools.aiagentcycle_get_faq.get`): Frequently asked questions about prices, maintenance and approach, verbatim from the pricing page. lang is nl or en.
