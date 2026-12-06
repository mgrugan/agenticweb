# reviewpaper.ai

Review forms for 29 ML/NLP/CV venues, AI conference deadlines and ICLR acceptance odds.

Hosted MCP server `https://reviewpaper.ai/mcp`, listed in the official MCP registry as `ai.reviewpaper/reviewpaper`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List venues with review forms** (`tools.reviewpaper_list_venues.get`): List the 29 ML / NLP / CV / data-mining venues whose reviewer forms reviewpaper.ai models, with the overall score scale, whether the form is official or modeled, and links. Use get_review_form for the full form.
- **List upcoming AI conference deadlines** (`tools.reviewpaper_list_deadlines.get`): Upcoming paper and abstract deadlines for ~64 ML, CV, NLP, robotics, speech, data-mining and AI conferences, soonest first, in AoE and ISO-8601 UTC. Projected (not yet announced) dates are excluded unless include_estimated is true.
