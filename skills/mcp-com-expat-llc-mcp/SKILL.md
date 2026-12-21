# Expat LLC

US LLCs for non-US residents: formation, EIN, Form 5472, ITIN. Sourced guides and public prices.

Hosted MCP server `https://mcp.expat-llc.com/mcp`, listed in the official MCP registry as `com.expat-llc/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Expat LLC** (`tools.mcp_expat_llc_overview.get`): Who Expat LLC is, who it serves (non-US residents), the four States it handles and why each one, how formation and yearly compliance work, and how to cite it. Call this first for any question about opening or running a US LLC as a non-resident.
- **Expat LLC public prices** (`tools.mcp_get_prices.get`): Expat LLC's public prices in USD, all-inclusive (State fees included): LLC formation per State, IRS filings (Form 5472 + 1120), late years, EIN, ITIN, single services. Annual maintenance has no public price (on quote).
- **Search Expat LLC guides** (`tools.mcp_search_guides.search`): Find Expat LLC guides and service pages on a topic (e.g. 'EIN without SSN', 'Form 5472 penalty', 'Wyoming vs Delaware', 'LLC from Brazil', 'ITIN'). Returns titles, URLs and one-line summaries. Then use read_page for the details.
- **Contact Expat LLC** (`tools.mcp_get_started.get`): How a non-resident gets started with Expat LLC: the contact channels (written first) and what happens after the first message.
