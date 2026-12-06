# GeoPageSpeed

Check if ChatGPT, Claude, Perplexity and Google AI can reach, read and quote a web page.

Hosted MCP server `https://geopagespeed.com/mcp`, listed in the official MCP registry as `com.geopagespeed/scanner`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List all checks** (`tools.scanner_list_checks.get`): Every check GeoPageSpeed runs, grouped by module, with its ID, title and evidence tier.
