# Brahim Bousnguar — portfolio

Brahim Bousnguar's portfolio: profile, availability, case studies, notes, CV requests.

Hosted MCP server `https://api.heybrahim.com/mcp`, listed in the official MCP registry as `com.heybrahim/portfolio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Profile** (`tools.portfolio_get_profile.get`): Brahim's headline, summary, location, languages, certifications (with verification links), skills and links. Start here.
- **Availability** (`tools.portfolio_get_availability.get`): Whether Brahim is open to new roles right now, what kind, from when, and where (dated).
- **List case studies, projects or notes** (`tools.portfolio_list_items.get`): List the client case studies (work), side projects (projects) or technical notes (notes), newest first, with a one-line summary and URL.
- **Search the portfolio** (`tools.portfolio_search.search`): Keyword search across every case study, project and note (e.g. "DataWeave", "CCv2 migration", "MCP"). Returns titles, URLs and a snippet; use get_item for the full text.
