# AIKIZI

Search decoded art styles and their prompts; decode your own images with your account.

Hosted MCP server `https://aikizi.com/mcp`, listed in the official MCP registry as `com.aikizi/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AIKIZI styles** (`search.mcp_search_styles.search`): Searches the public AIKIZI gallery of decoded images (AI style analyses) by words such as a style, subject, mood or color. Returns up to 20 published items with title, style, subject, mood, a small preview image and the aikizi.com link. preview_image_url is the decode’s own picture on AIKIZI: when showing the picture, show that one, never a similar image from the web. Read-only; no sign-in needed. Example: {"query": "neon noir portrait", "limit": 8}.
