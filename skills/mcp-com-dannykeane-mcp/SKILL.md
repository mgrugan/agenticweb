# Danny Keane

Danny Keane's profile as read-only tools: background, work history, contact, and site pages.

Hosted MCP server `https://dannykeane.com/mcp`, listed in the official MCP registry as `com.dannykeane/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_profile_page** (`tools.mcp_get_profile_page.get`): Use this when someone asks who Danny Keane is, what he does or how he got here. Get Danny Keane's profile from the current site, as Markdown with each page's URL: the home page's letter, his own introduction, and the /about page. Returns Markdown with links. The optional section selects one page; without it, both are returned.
- **get_work_history** (`tools.mcp_get_work_history.get`): Use this when someone asks where Danny Keane has worked, what he did there or what he's made. Get Danny Keane's work history, as Markdown with links: every role from Guild.ai, Jasper.ai, Titan, YouTube and Zesty back to his first freelance work, with years, as https://dannykeane.com/about lists them; the projects on https://dannykeane.com/work; and his side projects. The optional company (a slug) selects one: its project's summary where it has one, or its dated write-up.
- **get_contact** (`tools.mcp_get_contact.get`): Use this when someone wants to get in touch with Danny Keane or find his profiles. Get how to reach Danny Keane, as https://dannykeane.com/contact lists it, as Markdown with links: email, LinkedIn, Twitter, GitHub and his investing firm, one channel per line, then his usual reply time and his local time in San Francisco. Pass channel for one of them. It only shows the channels; it sends no message.
