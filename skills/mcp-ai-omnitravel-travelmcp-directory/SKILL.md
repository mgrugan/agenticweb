# travelMCP Directory

Search MCP servers, agent skills and APIs for travel: hotel ID mapping, rates, rooms.

Hosted MCP server `https://omnitravel.ai/mcp`, listed in the official MCP registry as `ai.omnitravel/travelmcp-directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search travel MCP tools** (`travel.travelmcp_directory_search_travel_tools.search`): Search the OmniTravel directory of MCP servers, agent skills and APIs for travel technology. Returns matching tools with their tagline, category, author and URL. Typo-tolerant full-text search.
- **List directory categories** (`travel.travelmcp_directory_list_categories.get`): List every category in the directory with its slug and how many listings it holds. Travel-specific categories such as hotel ID mapping and room type mapping are marked as pinned.
