# AfterAudit

Do ChatGPT, Google AI Mode and Claude recommend a site? A free check, then ready-to-paste fixes.

Hosted MCP server `https://mcp.afteraudit.com/mcp`, listed in the official MCP registry as `com.afteraudit/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Checklist for a type of page** (`tools.mcp_get_page_checklist.get`): A checklist for writing or reviewing one type of page: home, product, category, service, location, pricing, article, comparison, about or contact. Each item gives its reason and what it rests on: Google's own documentation, with the link, or good practice. A fixed general list in English or Turkish: no site is opened or examined, there is no score, and it does not count towards the daily checks. Documentation: https://afteraudit.com/claude-code
