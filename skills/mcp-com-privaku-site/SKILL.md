# PRIVAKU

Read-only facts, download links and search for PRIVAKU apps and tools. No account, no auth.

Hosted MCP server `https://privaku.com/mcp`, listed in the official MCP registry as `com.privaku/site`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List PRIVAKU products** (`search.site_list_products.get`): List every PRIVAKU app and SDK (pics., talk., Agent Shield, Eye, Brain SDK, Infinite, OnDevice SDK, Action AI) with slug, status, platforms and page URL.
- **Search privaku.com** (`search.site_search_site.search`): Keyword search across every page in the privaku.com sitemap. Returns page titles, URLs and short snippets.
- **PRIVAKU privacy policy summary** (`search.site_get_privacy_policy_summary.get`): The privaku.com privacy policy: short version, each section's text, last-updated date, per-app policy links and contact.
- **List free PRIVAKU web tools** (`search.site_list_free_tools.get`): The free PRIVAKU browser tools (translate, photo privacy check, remove photo location, screenshot to text, reduce photo size, image to PDF). They run in the browser; files are not uploaded.
- **PRIVAKU download links** (`search.site_get_download_links.get`): Official App Store, Android beta, web and Mac/SDK download links exactly as published on privaku.com. Optionally filter by product slug.
- **Search privaku.com (ChatGPT compatible)** (`search.site_search.search`): Search privaku.com pages. Returns {results:[{id,title,url}]}; pass an id to fetch for the full page text.
