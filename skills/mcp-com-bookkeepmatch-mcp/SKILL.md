# BookkeepMatch MCP Server

Compare true annual all-in bookkeeping, 1120-S/1065 tax prep, payroll, and catch-up fees across 8.

Hosted MCP server `https://bookkeepmatch.com/mcp`, listed in the official MCP registry as `com.bookkeepmatch/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate True Annual Bookkeeping Cost** (`tools.mcp_calculate_annual_bookkeeping.get`): Model true 12-month all-in bookkeeping, year-end federal/state tax prep, and W-2 payroll costs across 8 US bookkeeping services.
- **Get Bookkeeping Provider Fee Teardown** (`tools.mcp_get_provider_pricing_teardow.get`): Retrieve full 2026 monthly tiers, tax prep add-ons, catch-up fees, QBO/Xero ownership, and Who Should Skip criteria for one provider.
- **List Bookkeeping Comparisons & Buyer Scenarios** (`tools.mcp_list_bookkeeping_comparisons.get`): List all 8 head-to-head bookkeeping comparison verdicts and 6 small-business buyer scenario playbooks on BookkeepMatch.
- **BookkeepMatch Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for BookkeepMatch (bookkeepmatch.com). Read-only.
