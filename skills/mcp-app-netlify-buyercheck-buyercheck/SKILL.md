# BuyerCheck

Screen US gift and stationery shops for submission routes, buying terms and product restrictions.

Hosted MCP server `https://buyercheck.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.buyercheck/buyercheck`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **check_buyers** (`shopping.buyercheck_check_buyers.get`): Screen US shops against public submission terms. Use for stationery and gifts. Every input gets a row. Only listed sources have been reviewed. No contact, payment or live web requests.
- **list_buyers** (`shopping.buyercheck_list_buyers.get`): List reviewed shops, sources, known materials and last review dates.
