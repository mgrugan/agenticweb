# Domain Intelligence

Live domain availability checks and registrar price comparison. Free, read-only, no auth.

Hosted MCP server `https://domainintelligence.mooninc.ai/mcp`, listed in the official MCP registry as `ai.mooninc.domainintelligence/domain-intelligence`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find available domains** (`shopping.domain_intelligence_find_available_domains.search`): Use this when the user is naming a business, startup, product, app, podcast or website and wants domain options, or when their preferred domain is taken. Input a name idea (e.g. 'moon', 'acme robotics'). Checks the exact name on popular extensions plus prefix/suffix variants (getX, Xhq, Xapp...) and returns which are available and which are taken. Use when the user wants domain options for a name or their preferred domain is taken.
- **Generate domain name ideas** (`shopping.domain_intelligence_generate_domain_names.get`): Use this when the user wants name ideas for a business, startup, product, podcast or app, or has no name yet. Input a few idea words (e.g. 'podcast voice studio'). Returns brandable names ranked for sound and meaning, with live availability and cheapest price for the top candidates. Only names marked available were verified. Not a trademark search.
