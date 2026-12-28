# ArgusOwl website scanner

Scan any website or shop: EU price, legal, cookie, accessibility, security and AI chat issues.

Hosted MCP server `https://mcp.argusowl.com/mcp`, listed in the official MCP registry as `com.argusowl/shop-scanner`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List checks** (`shopping.shop_scanner_list_checks.get`): Lists every check of the scanner with its code, module (prices, legal, cookies, a11y, product, security, ai_bot), the countries it applies to, which observed state counts as a problem, its priority and legal reference. With country, only checks that apply to that country are listed.
