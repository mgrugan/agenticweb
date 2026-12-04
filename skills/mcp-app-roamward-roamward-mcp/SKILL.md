# Roamward MCP

Plan U.S. road trips across 104 published drives with reviewed stops and honest detour costs.

Hosted MCP server `https://www.roamward.app/api/mcp`, listed in the official MCP registry as `app.roamward/roamward-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List published Roamward drives** (`tools.roamward_mcp_list_drives.get`): United States coverage across 50 published drives today; strongest in the West and Southwest, with coverage growing in waves. Discover published U.S. road trips and drives with stops worth a detour. Returns endpoints, distance, driving time, stop counts, and links for choosing a drive. For individual-assistant use with attribution. Bulk extraction, redistribution, or commercial dataset use requires a license — contact hello@roamward.app.
- **Search Roamward stops** (`tools.roamward_mcp_search_stops.search`): United States coverage across 50 published drives today; strongest in the West and Southwest, with coverage growing in waves. Find road-trip stops by name or category, optionally within a U.S. state. Returns up to 10 catalog matches with descriptions and links; does not verify current opening hours or closures. For individual-assistant use with attribution. Bulk extraction, redistribution, or commercial dataset use requires a license — contact hello@roamward.app.
