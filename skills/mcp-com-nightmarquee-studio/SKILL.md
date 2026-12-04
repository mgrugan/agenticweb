# NightMarquee Studio

Make your own version of a cinematic website's footage, with your brand and product.

Hosted MCP server `https://mcp.nightmarquee.com/studio`, listed in the official MCP registry as `com.nightmarquee/studio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search designs** (`shopping.studio_search_designs.search`): Lists the designs a scene can be made of, with a title, tagline, category, a poster, a short preview clip and a live demo link for each. Filter by words or category and page through the results with the cursor. Use it to find a design, then pass its slug to create_scene. It needs no scope beyond the connection.
