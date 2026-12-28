# BlendIcons

Search 350K+ free static and animated icons in 8 styles and insert them as SVG, React or Vue code.

Hosted MCP server `https://mcp.blendicons.com/mcp`, listed in the official MCP registry as `com.blendicons.mcp/icons`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BlendIcons** (`search.icons_search_icons.search`): Search 350K+ logo-free static and animated BlendIcons by keyword. Returns up to 24 icons with ids, style, preview SVG URL and icon page link. Use a short English noun. Pass style to keep a UI consistent; style "all" searches every style (slower).
- **List BlendIcons styles** (`search.icons_list_styles.get`): List the 8 BlendIcons styles with slug, monochrome or multicolor, line or fill, and icon count. Use the slug in search_icons and get_icon.
- **List BlendIcons categories** (`search.icons_list_categories.get`): List icon categories (e.g. Food, Shopping, Users) with their sub-collections. Use a category or collection name as a search query.
