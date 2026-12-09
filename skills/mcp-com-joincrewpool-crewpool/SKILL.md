# CrewPool

Hire UK event, festival and bar crew by chat. Saves a draft job; the hirer confirms by email.

Hosted MCP server `https://joincrewpool.com/mcp`, listed in the official MCP registry as `com.joincrewpool/crewpool`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pay guidance** (`tools.crewpool_get_pay_guidance.get`): Returns CrewPool's own figures for what UK event crew are offered and ask for, with the source page.
- **Check pre-filled hire link clicks and conversions** (`tools.crewpool_hire_link_stats.get`): Returns privacy-clean, non-PII click and funnel stats for pre-filled /j/<slug> hiring links: human opens per link, rollups by src tag (e.g. Facebook group code), aggregate posted/confirmed job counts, and claim-screen funnel counts.
