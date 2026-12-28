# Elementor.com

Read-only Elementor facts: products, pricing, FAQ, roadmap, legal docs and site search.

Hosted MCP server `https://elementor.com/wp-json/elementor-content-mcp/v1/mcp`, listed in the official MCP registry as `com.elementor/public-content`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Elementor** (`search.public_content_search.search`): Search Elementor's public information: site pages, legal documents, roadmap entries, products, FAQ answers, resource links, Help Center articles and developer documentation (building addons, widgets, controls, hooks and the editor data structure). Use it first to find anything about Elementor. Returns matches with type, title, URL, a short snippet and, where available, the id to pass to fetch for the full text.
- **Product roadmap** (`search.public_content_get_roadmap.get`): Elementor's public product roadmap: features coming next, in progress and released. Use it for questions about what Elementor is building or has shipped. Filter by status name (for example "Coming next", "In progress", "Released", "Available now") and/or tag name (for example "AI", "Pro", a version such as "4.3"). Returns entries with title, date, status, tags and description.
