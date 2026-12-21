# Hopper Guides

Open guides for building things agents use. Read a guide step by step and check your own work.

Hosted MCP server `https://app.guides.hopperlabs.ai/api/mcp`, listed in the official MCP registry as `ai.hopperlabs/guides`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the guides** (`tools.guides_list_guides.get`): List every guide with the job it covers and what you end up with. Start here when you do not know which guide applies. Takes nothing.
- **Search the guides** (`tools.guides_search.search`): Search guides, steps, questions and words in plain language. Returns match ids (for fetch) and guide_ids (for get_guide).
- **Check H3C business readiness** (`tools.guides_h3c_readiness_check.get`): Check a business's answers about its setup against what its H3C tier needs: Clerk, Convex, Cloudflare, Vercel, Stripe, Integration Platform, MarketGraph PMF and KPI telemetry. Use it when someone gives their tier and setup and asks whether their H3C business is ready, or what is missing. Returns ready, the tier's price, weekly HopperChat credits and features as HopperLabs' business file states them, each missing part with what to do, and what to do first. It works from the answers alone and looks at nothing live, so each part still has to be proven on its own.
