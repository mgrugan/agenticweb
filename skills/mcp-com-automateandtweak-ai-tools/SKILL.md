# Automate & Tweak AI Tools Directory

Search, filter and compare 1,000+ AI tools by category, pricing and tag. 12 languages.

Hosted MCP server `https://automateandtweak.com/mcp`, listed in the official MCP registry as `com.automateandtweak/ai-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`search.ai_tools_search_tools.search`): Free-text search over the AI tools directory (names, aliases, subtitles, descriptions), ranked like the search on automateandtweak.com, with optional category / tag / listing type / pricing filters. Returns compact tool cards with canonical URLs; call get_tool for details.
- **List categories** (`search.ai_tools_list_categories.get`): All active tool categories with localized names, number of live tools and canonical URLs. Use the slug as `category` filter in search_tools / list_tools.
- **List tags** (`search.ai_tools_list_tags.get`): All active tags with localized names, number of live tools and canonical URLs, most used first. Use the slug as `tag` filter.
- **List listing types** (`search.ai_tools_list_types.get`): All active listing types (e.g. online tool, app, plugin) with localized names, number of live tools and canonical URLs. Use the slug as `type` filter.
- **List pricing types** (`search.ai_tools_list_pricing_types.get`): All active pricing types (free, freemium, subscription, ...) with localized names, number of live tools and canonical URLs. Use the slug as `pricing` filter.
- **Browse AI tools** (`search.ai_tools_list_tools.get`): Browse the directory without a search text, filtered by category, tag, listing type and/or pricing type, sorted like the site listing (newest first by default). Paginated: pass the returned `next_cursor` as `cursor` for the next page.
