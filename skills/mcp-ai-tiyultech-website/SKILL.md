# TiyulTech

TiyulTech website: pages, blog, workshops, programs, and sign-ups for demos and events.

Hosted MCP server `https://www.tiyultech.ai/mcp`, listed in the official MCP registry as `ai.tiyultech/website`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the TiyulTech website** (`tools.website_search_site.search`): Full-text search across every TiyulTech page: products, solutions, pricing, company, glossary, blog posts, workshops, and programs. Returns ranked results with page and markdown URLs. Use it first to find which page answers a question, then read_page for the full text.
- **Get pricing information** (`tools.website_get_pricing.get`): Explains how TiyulTech pricing works: quote-based APEX subscriptions and BrianHub agent add-ons, what drives the price, the FAQ, and how to request a quote. There is no public price list; use request_demo to get an offer.
- **List products** (`tools.website_list_products.get`): Lists every TiyulTech product module with its description and page: Booking Platform (group registration and payments), APEX Core (agentic ERP for sales, operations, and finance), BrianHub Agents, and Seasonal Recruiting (seasonal staff hiring, private by design). Optionally one family only.
- **List solutions by business model** (`tools.website_list_solutions.get`): Lists the travel business models TiyulTech serves (travel agents, inbound and outbound tour operators, DMCs, and more), each with a description and page. Use it to match the user's company type to the right solution.
- **List blog posts** (`tools.website_list_blog_posts.get`): Lists TiyulTech blog posts, newest first, with title, excerpt, publish date, topics, and URLs. Optionally filter by one topic or tag (e.g. AI, Finance, Operations). Use get_blog_post for a post's full text.
- **List workshops** (`tools.website_list_workshops.get`): Lists TiyulTech's live online workshops for tour operators with start and end times, time zone, registration deadline, and whether registration is open. Past sessions are left out unless includePast is true.
