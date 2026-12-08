# Ballistic

Read-only facts about the Ballistic memecoin launch platform: features, limits, fees.

Hosted MCP server `https://ballistic.app/mcp`, listed in the official MCP registry as `app.ballistic/ballistic`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ballistic features** (`tools.ballistic_get_features.get`): What Ballistic (ballistic.app, a memecoin launch platform) does: launch modes, funding, selling, automations, wallet tools, and what is not available. Each feature says which chains it works on. Read-only.
- **Launchpads and pairs** (`tools.ballistic_list_launchpads_and_pairs.get`): The launchpads Ballistic launches on today, with chain, gas coin, launch modes, who can use them, and what each can be paired with (for example SOL or USDC on pump.fun, a tokenised stock on StonkFun). Includes the live size of the pair lists when they can be read. Read-only.
- **Ballistic pricing** (`tools.ballistic_get_pricing.get`): Ballistic’s fee: the rate, when it is charged, what is free, and which costs belong to the chain or the launchpad. Returns the pricing page in full. Read-only.
- **Search Ballistic docs** (`tools.ballistic_search_docs.search`): Keyword search over Ballistic’s public pages, glossary and documentation. Returns matching sections with their URLs. Use it for how-to questions (set up, fund, launch, sell, withdraw). A result that describes a feature that is not available today is marked, and a documentation result on a tool that differs by chain carries the site’s answer; the mark and the answer override the page. Read-only.
