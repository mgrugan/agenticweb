# Local AI Prices

Daily prices, stock and measured LLM speeds for local AI computers and graphics cards.

Hosted MCP server `https://localaiprices.com/mcp`, listed in the official MCP registry as `com.localaiprices/localaiprices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search machines** (`finance.localaiprices_search_machines.search`): Find local AI computers and graphics cards by budget, memory and type. Returns price, measured tok/s, value (tok/s per 1,000 of currency), when the price was checked, and the page URL. Prices are checked once a day.
- **What changed** (`finance.localaiprices_list_changes.get`): Price drops, price rises, restocks and newly tracked machines, newest first. Set since to a timestamp and only later changes come back; reuse next_since from the reply for the next call. Prices are checked once a day.
- **List models** (`finance.localaiprices_list_models.get`): The open models we track: id, size, memory needed at 4-bit and 8-bit, how many machines fit each and how many have a measured speed, and the page URL.
