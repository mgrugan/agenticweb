# Jock Taxes for ChatGPT

Pro athlete after-tax salary calculators for MLB, NBA, NFL and NHL, built for ChatGPT.

Hosted MCP server `https://jocktaxes.com/mcp/chatgpt`, listed in the official MCP registry as `com.jocktaxes/chatgpt`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List calculator inputs** (`tools.chatgpt_list_tax_calculator_inputs.get`): List leagues, seasons, filing statuses, and team codes accepted by the NHL, NFL, MLB, and NBA tax calculators. Does not use calculation quota.
