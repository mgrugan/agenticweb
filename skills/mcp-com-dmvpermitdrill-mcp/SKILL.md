# DMV Permit Drill MCP Server

Practice state-accurate DMV learner permit questions with real MUTCD road sign SVGs, instant.

Hosted MCP server `https://dmvpermitdrill.com/mcp`, listed in the official MCP registry as `com.dmvpermitdrill/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Road Sign or DMV Practice Question** (`tools.mcp_get_road_sign_quiz_question.get`): Returns a verified MUTCD road sign or US DMV permit practice question with 4 multiple-choice options, the correct answer index, and official handbook explanation.
- **DMV Permit Drill Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for DMV Permit Drill (dmvpermitdrill.com). Read-only.
