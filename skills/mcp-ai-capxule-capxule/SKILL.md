# Capxule

The context marketplace: expert guided journeys your assistant runs step by step.

Hosted MCP server `https://capxule.ai/mcp`, listed in the official MCP registry as `ai.capxule/capxule`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a guided journey** (`shopping.capxule_find_journey.search`): Use when the user wants a guided, step-by-step journey on a topic, a skill or an exam. Searches the published journeys and returns up to three cards (id, title, summary, shape, languages, number of stops, estimated minutes, who it is for and not for, a premium flag, page_url). `in_progress: true` marks a journey this user already has open. When nothing matches, `alternatives` holds the three nearest journeys.
- **List journey categories** (`shopping.capxule_list_journey_categories.get`): Use when the user asks what kinds of journeys are available. Returns each category slug, a readable label, the number of journeys in it and a few example titles.
- **Browse journeys** (`shopping.capxule_browse_journeys.get`): Use when the user wants to look through the journeys, optionally within one category (a slug from list_journey_categories). Returns a page of the same cards as find_journey, with the total and next_offset.
