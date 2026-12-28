# Clymena

Clymena buys company data for AI training. Ask what it pays, check fit, send an enquiry or sample.

Hosted MCP server `https://clymena.com/mcp`, listed in the official MCP registry as `com.clymena/clymena`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the guides** (`data.clymena_search.search`): Search the guides of Clymena, a buyer of company data for AI training: selling or licensing company records to AI, prices, contracts, law and closing a company. Returns matching pages with ids for fetch.
- **What Clymena buys and how** (`data.clymena_get_buying_terms.get`): Clymena buys company data for AI training. Return what Clymena buys, from whom, the steps from the first enquiry to payment, what never belongs in a sale and how to start. Call this first when a person asks about selling company data to Clymena.
- **Compare published buying terms** (`data.clymena_find_data_buyers.search`): Compare a company's size and region with the published terms of nine buying programmes in this market: pay, minimum size, regions and payment timing, and whether they fit. Firms are not named. For Clymena's own answer on a company, use send_enquiry.
- **Reported prices for company data** (`data.clymena_get_reported_prices.get`): Return prices reported for company archives, offers that owners turned down, and the ranges that programmes publish. All in US dollars, with sources. Does not estimate the value of a particular company: Clymena names its own price in a written offer after a sample has been read.
- **What can be exported** (`data.clymena_get_export_options.get`): Say what an owner can export from Slack, Google Workspace or Microsoft Teams, what it takes, and how long the data stays after cancelling.
- **Steps to close a company** (`data.clymena_get_closing_checklist.get`): Return the steps for closing a solvent company in the US, the UK or Germany (GmbH), in order, with sources.
