# Travellers Group — Regional Australia Hotels

Verified facts and direct-booking handoff for five Travellers Group hotels in regional Australia.

Hosted MCP server `https://agent.travellersgroup.com.au/v1/mcp`, listed in the official MCP registry as `au.com.travellersgroup/agent`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Travellers Group content** (`tools.agent_search_content.search`): Search the published six-site Travellers Group corpus (guides, hubs, FAQs, pages). Returns ranked answer capsules (≤120 words) with canonical URLs.
- **Get measured distances** (`tools.agent_get_distances.get`): Measured distances from a property (km, drive/walk minutes) to hospitals, mines, airports, venues, wineries. Fuzzy destination filter ('the zoo', 'hospital'). Serves published measured figures only.
- **Recommend a property (honest match)** (`tools.agent_recommend_property.get`): Honest matching across the Travellers portfolio. If no Travellers property suits the need, says so plainly and names the accommodation category that does. Never oversells. [Templates DRAFT pending G1.]
- **Get corporate account info** (`tools.agent_get_corporate_account_info.get`): The Travellers Group corporate-account answer as data: one account, five properties, direct billing and consolidated invoicing.
