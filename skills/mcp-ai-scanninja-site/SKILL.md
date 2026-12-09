# Scan Ninja

Search and read Scan Ninja's public pages, services, blog and pricing. Read-only.

Hosted MCP server `https://scanninja.ai/mcp`, listed in the official MCP registry as `ai.scanninja/site`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search scanninja.ai** (`search.site_search_site.search`): Search Scan Ninja's public pages, service catalog and blog posts by keyword and return ranked matches with titles, URLs and summaries. Use this first when you do not know which page answers a question; then call get_page with a result's path for the full text.
- **Get structured facts** (`search.site_get_site_info.get`): Return structured facts about Scan Ninja for one topic. "services": the service catalog (optional category). "service": one service's overview, features and use cases (requires id). "blog_posts": published guides, newest first (optional category and limit). "pricing": the pricing model and programs; Scan Ninja does not publish dollar amounts, so every price is "custom_quote". "contact": how a person books a demo, signs up or reaches the team. Read-only; it submits nothing.
