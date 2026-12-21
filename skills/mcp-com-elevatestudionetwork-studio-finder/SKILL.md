# Elevate studio finder

Find yoga and wellness studios on Elevate, their classes, prices and schedule. No sign-in.

Hosted MCP server `https://api.elevatestudionetwork.com/mcp/public`, listed in the official MCP registry as `com.elevatestudionetwork/studio-finder`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Elevate** (`search.studio_finder_about_elevate.get`): What Elevate Studio Network is and does: features for studio owners and managers, instructors and members, who it is for, and how a studio gets started. Returns Markdown.
- **Search the Elevate Help Center** (`search.studio_finder_search_help.search`): Searches Elevate's Help Center guides (for studio owners, staff, instructors and members) and returns the best matching guides' text with their public links. Use it for how a feature works.
- **Find studios on Elevate** (`search.studio_finder_find_studios.search`): Lists studios that run on Elevate, nearest first when a location is given. Filter by a point (latitude/longitude, approximate is fine) and radius, a town/state/ZIP, part of a name, or a kind of class. Each result has the studio id ("slug") for get_studio and get_schedule.
