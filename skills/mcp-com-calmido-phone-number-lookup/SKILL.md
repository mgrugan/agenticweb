# Calmido Phone Number Lookup

Who is calling? Spam reports, a verdict and the business behind NL, BE and LU phone numbers.

Hosted MCP server `https://www.calmido.com/api/mcp`, listed in the official MCP registry as `com.calmido/phone-number-lookup`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Calmido phone directory** (`search.phone_number_lookup_search.search`): Find a phone number in the Calmido directory (Netherlands, Belgium, Luxembourg). The query is a phone number, international (+31 20 123 4567) or national (020 123 4567); it is not a name or free text. Returns the matching directory entry, if any. Pass its id to `fetch` for the verdict and reports.
