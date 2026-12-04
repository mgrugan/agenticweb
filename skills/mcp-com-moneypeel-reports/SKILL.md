# MoneyPeel reports

Revenue intelligence and growth research for SaaS and AI products.

Hosted MCP server `https://moneypeel.com/mcp`, listed in the official MCP registry as `com.moneypeel/reports`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List reports** (`tools.reports_list_reports.get`): Browse the public library, highest revenue first. No account needed, no reads spent, bounded pages. Each row carries the same public summary fields as search. Returns a `nextCursor` while more reports exist. A cursor is bound to the full request, including `limit`: keep the same sort, filters and page size when you page, or the server answers invalid_cursor rather than silently reusing it.
- **Search growth signals** (`tools.reports_search_growth_signals.search`): Rank revenue or MRR moves over an explicit window. Free: no account needed and no reads spent. Ranking rule — 7-day board: baseline at least $500 over the previous 7 days, or at least $1,000 over the previous 30 days. 30-day board: baseline at least $1,000 over the previous 30 days. Either way the change must be at least 20%. By default only rows that clear that gate are ranked, and total counts them — the sample is the public growth board (https://moneypeel.com/revenue?by=growth), not the whole catalogue. The default order is percentage — the same order the public growth board prints; absolut
