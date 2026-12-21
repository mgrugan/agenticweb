# AI SEO Lab Notes: AI crawler check

Check whether ChatGPT, Claude and Perplexity can read a web page, and look up our notes. No sign-in.

Hosted MCP server `https://aiseolabnotes.com/mcp`, listed in the official MCP registry as `com.aiseolabnotes/check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI SEO Lab Notes** (`tools.check_search_site.search`): Searches what AI SEO Lab Notes (aiseolabnotes.com) has published about AI search and AI crawlers: notes with measurements from the site's own request logs and experiments (what ChatGPT, Claude, Perplexity and Gemini fetch, what a click from each leaves in analytics, robots.txt and user fetchers, 402 and 403 answers, AI visibility scores), guides, summaries of research papers on generative engine optimization with their limits, and a glossary with sources. Returns up to 8 pages with title, kind, date, a one-line description and the address. Use read_page with an address to get the full text bef
