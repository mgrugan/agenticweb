# FindMyBroker

Check firm research steps, explain trading terms and estimate trade costs. No advice.

Hosted MCP server `https://findmybroker.app/mcp`, listed in the official MCP registry as `app.findmybroker/search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to check a firm yourself** (`tools.search_how_to_check_a_firm.get`): Education only. Five general steps to check any broker or exchange on an official register, with the official pages for one country where available. It does not look up, judge or recommend a firm. The only input is a country; firm names are not looked up.
- **Work out what one trade costs** (`tools.search_work_out_trade_cost.get`): Education only. Adds up the cost in US dollars of one purchase and one sale of the same size, from numbers the person gives. Same sum as the calculator on findmybroker.app. Fees of single firms are not known to it; all amounts are inputs.
