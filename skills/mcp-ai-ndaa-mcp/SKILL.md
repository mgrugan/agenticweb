# NDAA.AI FY2027 Tracker

FY2027 NDAA tracker: status, H.R. 11244/SASC text, diffs, news, subscribe links

Hosted MCP server `https://mcp.ndaa.ai/mcp`, listed in the official MCP registry as `ai.ndaa/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bill status** (`media.mcp_get_status.get`): Current FY2027 NDAA bill status (H.R. 8800 / S. 4784 / H.R. 11244 and SASC negotiated text): headline, summary, next steps, stage tracker, and as-of date. Cite the returned ndaa.ai URL.
- **Latest NDAA news** (`media.mcp_latest_news.get`): Latest NDAA news items tracked on ndaa.ai (outlet, date, summary, source URL, and the /news page to cite).
- **List update posts** (`media.mcp_list_updates.get`): List ndaa.ai's dated NDAA update posts, newest first: date, title, story count, status note, and the /updates/YYYY-MM-DD URL to cite.
- **Get an update post** (`media.mcp_get_update.get`): Get one dated NDAA update post (the newest if no date): intro, every story (headline, outlet, summary, source URL), status note, and the canonical URL.
