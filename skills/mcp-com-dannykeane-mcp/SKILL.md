# Danny Keane

Danny Keane's profile as read-only tools: background, work history, contact, and site pages.

Hosted MCP server `https://dannykeane.com/mcp`, listed in the official MCP registry as `com.dannykeane/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_profile_page** (`tools.mcp_get_profile_page.get`): Danny Keane's background, written by Danny: the story of his career in his own words, then a table with one row per company (role or focus, and a highlight), from the terminal's about command. Returns plain text with Markdown links. The optional section selects story or career; without it, both are returned. The site's /about page as a document is get_doc, slug about, on https://dannykeane.com/docs/mcp.
- **get_work_history** (`tools.mcp_get_work_history.get`): Danny Keane's roles, newest first: one line each with company, title and years, then side projects and advising. The optional company (a slug from that list) selects one role in detail: title, dates and Danny's own account of the work. Returns plain text with Markdown links. get_profile_page has the shorter story.
- **get_contact** (`tools.mcp_get_contact.get`): Get how to reach Danny Keane: email, LinkedIn, Twitter, GitHub, Figma and his investing firm, one channel per line, then his San Francisco local time and usual reply time. Pass channel for one of them. Returns plain text. It only shows the channels; it sends no message.
