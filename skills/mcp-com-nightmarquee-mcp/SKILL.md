# NightMarquee

Cinematic website designs with build prompts and starters, plus a check for AI-look problems.

Hosted MCP server `https://mcp.nightmarquee.com/mcp`, listed in the official MCP registry as `com.nightmarquee/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search designs** (`tools.mcp_search_designs.search`): Lists designs in the NightMarquee library, with a title, tagline, category, a poster, a short preview clip, whether a starter pack exists and a live demo link for each. Filter by words, category, free or paid, and page through the results with the cursor. Use it to find a design before reading it with get_design. It needs no account; `open` says whether the connected account can read a design's build prompt. Each call shows the user its own picker, so search once with broad words rather than several narrow searches.
