# MakeMyContent

Draft posts, ads and video scripts, make short clips from your own long video, and read pricing.

Hosted MCP server `https://contentcreatorai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/contentcreatorai`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`media.contentcreatorai_get_company_info.get`): Who runs MakeMyContent, what it sells, contact details and policy links. Read-only, no key needed.
- **get_pricing** (`media.contentcreatorai_get_pricing.get`): Exact live prices (USD) for MakeMyContent plans and MakeMyContent Clips, with checkout lookup keys. Read-only, no key needed.
- **list_pricing** (`media.contentcreatorai_list_pricing.get`): Every live price in USD, identical to the pricing page and /pricing.json: plans, yearly (10x monthly), Clips, Narrate, template pack.
- **search_site** (`media.contentcreatorai_search_site.search`): Search MakeMyContent pages by keyword; returns title, URL and a snippet.
- **sounds_like_you** (`media.contentcreatorai_sounds_like_you.get`): Score how human a caption or short post sounds (0-100 plus plain-English suggestions). Deterministic, read-only, no key needed.
