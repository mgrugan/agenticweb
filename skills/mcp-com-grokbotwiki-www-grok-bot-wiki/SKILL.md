# Grok Bot Wiki

Grok Bot search and free submissions, with optional paid upgrade links. Not affiliated with xAI.

Hosted MCP server `https://www.grokbotwiki.com/api/mcp`, listed in the official MCP registry as `com.grokbotwiki.www/grok-bot-wiki`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Grok Bot templates** (`search.grok_bot_wiki_search_bots.search`): Search community Grok Bot templates by task, keyword, category or app (up to 20 results). Returns name, slug, directory page URL, x.ai share link, creator, a summary (at most 300 characters) and category. Listings are read from public share pages and are not tested. Cite the url field.
- **List Bot categories** (`search.grok_bot_wiki_list_categories.get`): The eight directory categories and the tag collections, with live counts and page links. Also lists the app slugs accepted by search_bots.
- **Search Grok Bot guides** (`search.grok_bot_wiki_search_guides.search`): Search the setup, pricing, workflow, safety and troubleshooting guides. Returns title, URL, description and last update date.
- **Search Grok Bot Wiki** (`search.grok_bot_wiki_search.search`): ChatGPT connector search: ids, titles and URLs across Bots and guides. Pass an id to fetch for the full text.
