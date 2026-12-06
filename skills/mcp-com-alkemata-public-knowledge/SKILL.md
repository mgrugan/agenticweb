# Alkemata Knowledge Gateway

Read Alkemata articles and maps; submit reviewed proposals; create map content with authorization.

Hosted MCP server `https://alkemata.com/wp-json/mcp/alkemata-public`, listed in the official MCP registry as `com.alkemata/public-knowledge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Alkemata MCP** (`places.public_knowledge_get_app_info.get`): Start here for the canonical endpoint, map ID, and the difference between pending proposals and map publishing.
- **List knowledge maps** (`places.public_knowledge_list_maps.get`): List exact map IDs and world bounds before creating content.
- **List map categories** (`places.public_knowledge_list_map_categories.get`): List published topic/category names and depth on a map for add_map_content.
- **How to use Alkemata** (`places.public_knowledge_get_agent_guidance.get`): Start here for article and map reading, anonymous proposals, and authenticated map creation rules.
- **Search map topics** (`places.public_knowledge_search_topics.search`): Search published topic titles and summaries. Responses are bounded to 100.
- **Search website posts and pages** (`places.public_knowledge_alkemata_search_published_co.search`): Search published WordPress posts or pages through the existing public MCP.
