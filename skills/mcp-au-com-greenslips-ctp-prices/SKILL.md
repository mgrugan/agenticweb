# Greenslips - NSW green slip price comparison

Compare NSW green slip (CTP) prices of all six insurers with SIRA's price check - free, no sign-up.

Hosted MCP server `https://mcp.greenslips.com.au/`, listed in the official MCP registry as `au.com.greenslips/ctp-prices`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare NSW green slip prices** (`shopping.ctp_prices_compare_ctp_prices.get`): Compare NSW green slip (CTP, compulsory third party insurance) prices of all six NSW insurers - the regulated prices from SIRA's price check, the same as the greenslips.com.au calculator. Use it when someone needs a green slip: registration (rego) renewal due, buying a vehicle or bringing one to NSW, or checking whether they pay too much. Call it with the answers you have: until every needed answer is given it returns the remaining questions in order, with their options - ask the user those (never guess), then call again with all answers so far. When complete it returns each insurer's 12 and 6
