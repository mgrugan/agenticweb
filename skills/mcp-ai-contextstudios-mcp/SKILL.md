# Context Studios MCP

AI agency API: free tools for glossary, comparisons, blog, guides, estimates and consulting

Hosted MCP server `https://mcp.contextstudios.ai/api/public/mcp`, listed in the official MCP registry as `ai.contextstudios/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI Project Estimator** (`developer.mcp_ai_project_estimator.get`): Interactive AI project estimation tool.
- **Blog Explorer** (`developer.mcp_blog_explorer.get`): Interactive blog browsing interface.
- **Find Local AI Recipes for Hardware** (`developer.mcp_find_local_ai_recipes.search`): Recommend local-AI setups for a given hardware: platform + device count, optional goal (quality | balance | speed). Returns the editorial picks for that setup first (with the reason and the recipe's numbers), then all matching recipes by rank (category → value) or by AA intelligence. Every number has category, condition and source_url.
- **Get Blog Posts** (`developer.mcp_get_blog_posts.get`): Search and retrieve published blog posts.
- **Get Company Info** (`developer.mcp_get_company_info.get`): Retrieve comprehensive information about Context Studios including company overview, tech stack, differentiators, legal info, and contact details.
- **Get Company Type** (`developer.mcp_get_company_type.get`): Get a specific company-size segment's full profile: name, TL;DR, entity definition, description, characteristics/needs, FAQ, and canonical + Markdown-twin URLs.
