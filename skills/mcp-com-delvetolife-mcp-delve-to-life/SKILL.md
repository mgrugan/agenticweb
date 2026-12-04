# Delve to Life

Dress codes explained, outfit formulas by occasion and weather, and clothing colour combinations.

Hosted MCP server `https://mcp.delvetolife.com/mcp`, listed in the official MCP registry as `com.delvetolife.mcp/delve-to-life`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List dress codes** (`travel.delve_to_life_list_dress_codes.get`): The dress-code ladder from least to most formal (casual → white tie), with a one-line meaning for each and general tips for vague invitations. Use to compare codes or orient before explaining one.
- **Suggest an outfit formula** (`travel.delve_to_life_suggest_outfit.get`): Build a written outfit formula from clothes people usually already own, for an occasion, the weather and a style mood. Returns five pieces with notes, a three-colour palette, why it works, and a link to adjust it in the Delve to Life outfit studio.
- **Clothing colour combinations** (`travel.delve_to_life_colour_combinations.get`): Twelve tested clothing colour combinations with how to wear them, plus four colour-wheel shortcuts. Optionally filter by a colour the user already owns (e.g. "olive", "navy", "brown").
- **Search Delve to Life guides** (`travel.delve_to_life_search_guides.search`): Find the most relevant Delve to Life style guide for a question (dress codes, weddings, funerals, interviews, weather, colour, proportion, screen-inspired style). Returns titles, URLs, summaries and quick answers.
