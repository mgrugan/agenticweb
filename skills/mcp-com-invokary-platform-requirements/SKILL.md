# Invokary Platform Requirements

What Claude, ChatGPT, Cursor and the MCP Registry require to list an MCP connector or plugin.

Hosted MCP server `https://mcp.invokary.com/mcp`, listed in the official MCP registry as `com.invokary/platform-requirements`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List platforms** (`data.platform_requirement_list_platforms.get`): Lists the platforms in the Platform Requirements dataset (Claude, ChatGPT, Cursor and the Official MCP Registry): each one's directory, vendor, number of requirements, topics and latest check date. Use it to see what the dataset covers and which ids the other tools take.
- **Get a platform's requirements** (`data.platform_requirement_get_platform_requirements.get`): Returns what one platform requires before it lists an MCP connector or plugin, each requirement with its sources, evidence label and the date it was last checked. Narrow the list to one topic (category) or one product surface. Platforms: claude (Claude), chatgpt (ChatGPT), cursor (Cursor), mcp-registry (MCP Registry), ecosystem (MCP specification).
- **Compare platforms** (`data.platform_requirement_compare_platforms.get`): Sets the requirements of two or more platforms side by side, grouped by topic, to show where they differ, for example on authentication or on what a submission needs. Leave platforms out to compare all four directories.
- **Search requirements** (`data.platform_requirement_search_requirements.search`): Finds requirements whose text matches keywords or a question, such as "privacy policy", "OAuth" or "test cases", across every platform or within one. Returns up to 10 matches, best first, with their sources and check dates.
- **List platform changes** (`data.platform_requirement_list_platform_changes.get`): Lists Invokary's dated notes on changes to these platforms' submission rules, most recently updated first, optionally for one platform or updated on or after a date. Each note links to its full text.
