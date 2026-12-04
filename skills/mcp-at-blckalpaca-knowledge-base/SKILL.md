# Blck Alpaca Agentic Audit & Knowledge Base

Audit a website for AI-agent readiness and GEO. Knowledge base on SEO, GEO and AI agents (de/en/sk).

Hosted MCP server `https://blckalpaca.at/mcp`, listed in the official MCP registry as `at.blckalpaca/knowledge-base`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Knowledge Base** (`tools.knowledge_base_search_knowledge_base.search`): Full-text search across the titles, short definitions and main keywords of Blck Alpaca's Knowledge Base articles (SEO, GEO, AI agents, marketing automation). Returns matches with URL and path triple; get_knowledge_article fetches the full text.
- **List categories and topics** (`tools.knowledge_base_list_knowledge_categories.get`): Returns the structure of the Knowledge Base: every category with its topics, each with slug and URL. The entry point when no search term is known.
