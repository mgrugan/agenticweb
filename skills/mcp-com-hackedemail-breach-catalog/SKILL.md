# HackedEmail Breach Catalog

Read-only HIBP breach catalog search, breach details, latest breaches, and SPF/DMARC domain checks.

Hosted MCP server `https://hackedemail.com/api/mcp`, listed in the official MCP registry as `com.hackedemail/breach-catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the breach catalog** (`shopping.breach_catalog_search_breaches.search`): Search public Have I Been Pwned breach metadata by title, name, domain, year, or data class. Does not accept email addresses or passwords.
- **List the newest breaches** (`shopping.breach_catalog_latest_breaches.get`): List the newest public breaches by the date they were added to Have I Been Pwned.
