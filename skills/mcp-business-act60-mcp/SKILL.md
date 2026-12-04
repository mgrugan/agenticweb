# Act 60 Business

Puerto Rico Act 60 and Act 22 decree rules with citations, deadlines and CECFL nonprofits, en/es

Hosted MCP server `https://mcp.act60.business/mcp`, listed in the official MCP registry as `business.act60/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Hello** (`tools.mcp_hello.get`): Returns a greeting with the signature and trace lines. Used to check that the server answers.
- **Upcoming Act 60 compliance dates** (`tools.mcp_next_deadlines.get`): Lists the next Act 60 compliance dates for a segment and regime (annual report, CPA report, CECFL list year, federal return, Form 8898, Chapter 3 filings), each with the canon passage that sets it, its verified-on date and regime tag. Dates no verified source states are left out.
- **Act 60 compliance calendar feed** (`tools.mcp_calendar_feed.get`): Returns an ICS calendar feed URL with the Act 60 compliance dates for a segment and regime, each event citing its rule. No login and no contact; the URL holds only the segment, regime, decree year and language.
