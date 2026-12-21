# Codemate website

Read-only Codemate search, MCP Apps views, articles, case studies, company facts, contacts and jobs.

Hosted MCP server `https://codemate.com/mcp`, listed in the official MCP registry as `com.codemate/website`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Codemate's website** (`search.website_search_site.search`): Search Codemate's website: service pages, client case studies and articles. Returns matching titles with their URLs and a one-line summary, or an exact-match editorial FAQ answer with its source. Use this to find out what Codemate does, which industries and technologies it has delivered in, or whether it has written about a topic.
- **List Codemate case studies** (`search.website_list_references.get`): List Codemate client case studies (references) with client, industries, services, summary and URL, filtered by industry, service or client. Use it to answer in text what Codemate has delivered, for whom, or its experience in a sector; search_site returns only the closest few and mixes in articles. To show the user a browsable, filterable view, use search_view.
- **List Codemate articles** (`search.website_list_articles.get`): List Codemate's published articles, newest first, with date, category, summary and URL. Filter by category or by date. Use this when asked what Codemate has written or published about something, or for recent news — search_site only returns the closest few matches.
- **Read a Codemate page** (`search.website_get_topic.get`): Read the full text of one of Codemate's main pages. Valid ids: what-we-do, design, code, care, how-we-deliver, ai-transformation, solutions, paimen-ai, about, google-partnership. Returns the page summary, its sections and any FAQ. Use this to answer questions about Codemate's services, delivery model, AI transformation offering or the Paimen agentic UX platform.
- **List open positions** (`search.website_list_open_positions.get`): List the jobs Codemate is currently hiring for, with location, the job page URL and the application link. Use this when asked whether Codemate is hiring, or about careers and open roles.
- **Get Codemate company facts** (`search.website_get_company_info.get`): Get authoritative facts about Codemate as a company: what it does, its legal entities, and whatever else it publishes about itself. Use this when asked to describe or introduce Codemate, rather than assembling an answer from service pages and articles. Only states facts Codemate has verified — if something is not returned, it is not published, so do not infer it.
