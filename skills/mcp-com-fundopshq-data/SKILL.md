# FundOpsHQ Data

Free private-markets data: fund closes, firm pages, LP allocations, deals, events. Cited. CC BY 4.0.

Hosted MCP server `https://fundopshq.com/mcp`, listed in the official MCP registry as `com.fundopshq/data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search private fund closes** (`data.data_search_fund_closes.search`): Search FundOpsHQ's table of private fund closes (first, interim and final) reported in the news. Filter by asset class, date range, minimum size in USD millions, firm or fund name words, and stage. Returns up to 50 rows, newest first (or largest first with sort="size"), each with firm, fund, size, stage, date, the source report and the FundOpsHQ story URL.
- **Latest private fund closes** (`data.data_latest_fund_closes.get`): The newest private fund closes FundOpsHQ has reported, newest first, optionally for one asset class. Up to 50 rows with firm, fund, size, stage, date, source and FundOpsHQ URL.
- **Upcoming private markets events** (`data.data_upcoming_events.get`): Upcoming private markets conferences, forums and networking events in North America from the FundOpsHQ events calendar (in person and hybrid; every date checked at the organizer), soonest first. Filter by city, topic and date window. Returns up to 50 events with dates, place, organizer, cost where checked, the organizer's page and the FundOpsHQ event page.
- **Search firms and LPs** (`data.data_search_firms.search`): Find a manager in FundOpsHQ's fund table by name (matches anywhere in the name: "ares" finds Ares Management first), with how many close rows FundOpsHQ holds for it and its latest close, plus any US public pension plan in LP Allocations that matches. Up to 50 firms, each with its FundOpsHQ page.
- **New in the data this week** (`data.data_this_week.get`): The rows FundOpsHQ's tables gained since Monday (New York time), all types mixed by date: fund closes, LP allocation changes, Heard on items, with counts per type and a FundOpsHQ link per row.
- **The data change log** (`data.data_data_changes.get`): FundOpsHQ's public change log for the last 30 days: rows added, updated (LP allocations), corrected, removed and verified against their source, each with the reason and the source, newest first; plus the "time to row" (median days from a report's publication to its row) and counts. Filter by kind, table and date.
