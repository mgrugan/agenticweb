# Context Studios MCP

AI agency API: free tools for glossary, comparisons, blog, guides, estimates and consulting

Hosted MCP server `https://mcp.contextstudios.ai/api/public/mcp`, listed in the official MCP registry as `ai.contextstudios/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI Project Estimator** (`developer.mcp_ai_project_estimator.get`): Rough, rule-based effort estimate for a software/AI project. Infers the project type and features from keywords in the description (or uses the given projectType/features) and returns an effort class (S/M/L/XL), total timeline in weeks, a phase breakdown that sums to that total, per-feature effort impact and a suggested tech stack. Indicative only: no prices, not a quote. Renders an interactive estimate view in hosts that support MCP Apps.
- **Blog Explorer** (`developer.mcp_blog_explorer.get`): Browse published Context Studios blog posts, optionally filtered by search query, tag and language. Returns a short post list (title, excerpt, URL) and renders an interactive list view in hosts that support MCP Apps. Use fetch with a post URL for the full text.
- **Find Local AI Recipes for Hardware** (`developer.mcp_find_local_ai_recipes.search`): Recommend local-AI setups for a given hardware: platform + device count, optional goal (quality | balance | speed). Returns the editorial picks for that setup first (with the reason and the recipe's headline number), then the matching recipes by rank (category → value) or by AA intelligence, paginated (limit default 10, max 25; offset/next_offset). Compact rows — call get_local_ai_recipe(slug) for all numbers, weights and sources. Every number has category, condition and source_url.
- **Get Blog Posts** (`developer.mcp_get_blog_posts.get`): List published Context Studios blog posts (title, excerpt, tags, URL), optionally filtered by keyword query, tag and language. Default 5 results. Use fetch with a post URL for the full text.
- **Get Company Info** (`developer.mcp_get_company_info.get`): Retrieve comprehensive information about Context Studios including company overview, tech stack, differentiators, legal info, and contact details.
- **Get Company Type** (`developer.mcp_get_company_type.get`): Get a specific company-size segment's full profile: name, TL;DR, entity definition, description, characteristics/needs, FAQ, and canonical + Markdown-twin URLs.
