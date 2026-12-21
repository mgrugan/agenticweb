# Fourth Feed

Search AI video tools: prices, free credits, traffic and agent-readiness.

Hosted MCP server `https://fourthfeed.com/mcp`, listed in the official MCP registry as `com.fourthfeed/fourthfeed`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI video tools** (`media.fourthfeed_search_tools.search`): Search the Fourth Feed directory of AI video tools (generators, avatars, editors, dubbing, lyric videos, faceless shorts, video APIs). Every word in q must appear in the name, domain, summary, category or use tags (compound words like "lipsync" also match "lip sync"). Filter by category id (see list_categories) or agent_ready (has llms.txt, an official MCP registry entry or a public API). Returns brief records; use get_tool for the full one.
- **List categories** (`media.fourthfeed_list_categories.get`): The categories used to sort tools, with how many tools each has.
- **List newly added tools** (`media.fourthfeed_list_new_tools.get`): Tools by the date Fourth Feed first saw them, newest first. Pass since (YYYY-MM-DD) to get only those first seen on or after that day.
- **List quantitative video benchmarks** (`media.fourthfeed_list_benchmarks.get`): List Fourth Feed’s standardized AI video benchmark suites (e.g. product-i2v-v1, motion-swap-v1) with frozen R2 test cases, script pass gates, run counts and current effective $/s leaders.
- **List referral codes** (`media.fourthfeed_list_referrals.get`): Fourth Feed’s own referral codes for AI video tools and APIs: what a new user gets (as the tool states it), the link or code, the terms and the date checked. Use it when someone asks which video tool gives free credits. Fourth Feed gets credits or a commission when these are used; say so when you share one.
- **Get paid listing plans, Hero slots, and eligibility** (`media.fourthfeed_get_submission_options.get`): Returns the 3 one-time listing tiers ($19 Standard, $49 Cinema Spotlight, $99 Hero Stage max 3 slots), live Hero Stage slot availability, no-forced-comparison showcase policy, and listing and upgrade eligibility for an optional domain so an agent can summarize options for the user before checkout.
