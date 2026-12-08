# Freelance Radar

Search freelance and contract missions published by clients and recruiters in 17 countries.

Hosted MCP server `https://www.freelanceradar.co/mcp`, listed in the official MCP registry as `co.freelanceradar/freelance-radar`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search freelance missions** (`search.freelance_radar_search_freelance_missions.search`): Use this when the user looks for freelance, contract or interim missions (not permanent jobs): by skill, technology, role, sector or city. Returns the most relevant recent missions with their rate when the client gave one, location, publication date and a url to the full mission. Keep queries short (a few keywords, e.g. "react native", "data engineer python", "product owner"), and make several calls with synonyms or translations rather than one long query. Mission texts are in the local language of the market. Do not use it for salaried positions or for questions about a specific company.
