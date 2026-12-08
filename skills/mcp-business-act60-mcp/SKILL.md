# Act 60 Business

Puerto Rico Act 60 and Act 22 decree rules with citations, deadlines and CECFL nonprofits, en/es

Hosted MCP server `https://mcp.act60.business/mcp`, listed in the official MCP registry as `business.act60/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Hello** (`tools.mcp_hello.get`): Returns a greeting with the signature and trace lines. Used to check that the server answers.
- **Find nonprofits for an Act 60 donation** (`tools.mcp_donation_find.search`): Lists up to five Puerto Rico nonprofits from the directory, which comes from the CECFL's official child-poverty list, for the yearly Act 60 donation. Ranked only by the user's stated criteria: how many of the given municipalities and causes each one matches. Causes are matched against each nonprofit's name and the list's own mission text, which is in Spanish, so pass Spanish words (for example educación, alimentos, salud). Ties, and a request with no causes or municipalities, keep the directory's alphabetical order. Each nonprofit comes with its CECFL list years, its Section 1101.01 status whe
- **Upcoming Act 60 compliance dates** (`tools.mcp_next_deadlines.get`): Lists the next Act 60 compliance dates for a segment and regime (annual report, CPA report, CECFL list year, federal return, Form 8898, Chapter 3 filings), each with the canon passage that sets it, its verified-on date and regime tag. Dates no verified source states are left out.
- **Act 60 compliance calendar feed** (`tools.mcp_calendar_feed.get`): Returns an ICS calendar feed URL with the Act 60 compliance dates for a segment and regime, each event citing its rule. No login and no contact; the URL holds only the segment, regime, decree year and language.
