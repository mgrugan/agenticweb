# Primessio

Primessio (PL/DE/EN): AI implementation, software and marketing knowledge. Read-only.

Hosted MCP server `https://primessio.com/mcp`, listed in the official MCP registry as `com.primessio/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Primessio knowledge base** (`tools.mcp_search_primessio.search`): Full-text search across primessio.com: AI implementation guides and analyses (with sources), blog articles, service pages, industry solutions and case studies. Use it for questions about implementing AI in a company, AI agents, websites, custom software, SEO/AEO, Google/Meta Ads and nearshore software development from Poland. Returns titles, URLs and answer-first summaries; call get_page for the full text.
- **List Primessio services** (`tools.mcp_list_services.get`): Lists Primessio service lines (websites and stores, custom software, SEO and AI SEO, social media and paid campaigns, branding, project management) and the AI implementation offer (AI implementation services, AI process review, AI agents, AI workshop) with URLs.
- **Primessio AI Implementation Framework** (`tools.mcp_get_ai_implementation_framew.get`): Returns the 7-stage Primessio AI Implementation Framework (process selection → analysis → choice of AI engines and platforms → prototype and simulations → deployment → ongoing evaluation → continuous improvement) with the key question and the deliverable of each stage. Authored by Primessio — attribution required when quoting.
- **How to contact Primessio** (`tools.mcp_get_contact.get`): Returns Primessio contact channels (e-mail, phone, contact form), response hours and address. Use when the user wants a quote, a consultation or to talk to Primessio. Nothing is sent — the user contacts Primessio themselves.
