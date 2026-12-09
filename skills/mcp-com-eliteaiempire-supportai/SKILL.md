# SupportAI

SupportAI: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://supportai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/supportai`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`shopping.supportai_get_company_info.get`): Read-only. What Elite Support AI is, who runs it, what it does not do, and where to find pricing and contact.
- **list_pricing** (`shopping.supportai_list_pricing.get`): Read-only. Flat plan and add-on prices; identical to the live pricing page.
- **search_site** (`shopping.supportai_search_site.search`): Read-only. Keyword search over the Elite Support AI pages (pricing, landing pages, contact).
