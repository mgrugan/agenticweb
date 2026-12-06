# MindWalk Investor Facts

Public facts about MindWalk Holdings Corp. (Nasdaq: HYFT): description, SEC filings, events, FAQ.

Hosted MCP server `https://agent.mindwalkai.com/mcp`, listed in the official MCP registry as `com.mindwalkai/investor-facts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Describe the company** (`tools.investor_facts_describe.get`): One-paragraph description plus identity, listing, classification and reporting facts.
- **Recent SEC filings** (`tools.investor_facts_recent_filings.get`): Most recent SEC filings from EDGAR with form, date and document link.
- **Upcoming events** (`tools.investor_facts_upcoming_events.get`): Upcoming earnings dates, conferences and milestones with confirmation status.
- **Corporate history** (`tools.investor_facts_history.get`): Dated corporate events (incorporation, Nasdaq listing, BioStrand acquisition, name and ticker changes, identifier changes), each with the filing it comes from.
- **Recent press releases** (`tools.investor_facts_press_releases.get`): Headlines of recent press releases as furnished to the SEC on Form 6-K, with date and link to the exhibit.
- **Reported financials** (`tools.investor_facts_financials.get`): Latest annual and latest interim figures (revenue, profit or loss, cash, total assets, equity) and shares outstanding, as reported to the SEC in XBRL, with form, filing date and link. When the company reports in a currency other than the one its shares trade in, a usd block restates each figure at Bank of Canada rates and names the rate and date used.
