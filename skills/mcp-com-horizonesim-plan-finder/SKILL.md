# Horizon eSIM

Find Horizon travel eSIM plans with EUR prices and plan links, coverage and phone checks.

Hosted MCP server `https://horizonesim.com/api/v1/mcp/public`, listed in the official MCP registry as `com.horizonesim/plan-finder`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Horizon destinations** (`travel.plan_finder_search_destinations.search`): Finds Horizon's country, regional and global destinations by English name, slug or ISO country code, for a destination whose name is unclear or a trip through several countries. With coveringCountries (ISO-3 codes) it returns only the destinations that cover every country of the itinerary. Returns each destination's name, slug and type. With coveringCountries and minDays or minDataGb, each destination also gets cheapestMatchingPlan: its cheapest plan in EUR (Regular price) whose package covers every listed country and matches the filters, with a link to the plan's page, or null; and for two or
- **eSIM troubleshooting steps** (`travel.plan_finder_get_troubleshooting_steps.get`): Returns Horizon's approved steps for one eSIM problem, in the customer's language and in the order to try them: the eSIM does not install, no signal, signal but no internet, slow data, or the hotspot does not work. None of the steps deletes the eSIM.
- **Current Horizon support policies** (`travel.plan_finder_get_support_policy.get`): Answers activation and first-use timing, refund eligibility, hotspot and speed policy, or human support availability from Horizon's shared policy constants, and how to top up an eSIM (top_ups), how and when to install one (installation) or the accepted payment methods (payment_methods) from the Help page's answers. No order ID or verification is needed. This never performs a refund or a handoff, and top_ups does not check which top-ups a particular eSIM can get.
