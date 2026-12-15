# Internet Aesthetics

168 named visual styles, from Frutiger Aero to Bauhaus, with palettes, fonts, rules and references

Hosted MCP server `https://internetaesthetics.com/mcp`, listed in the official MCP registry as `com.internetaesthetics/internet-aesthetics`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search aesthetics** (`tools.internet_aesthetics_search_aesthetics.search`): Find styles by name, alias, colour, era or motif, such as "y2k", "90s", "glossy chrome" or "web 2.0"; typos are fine. Returns each match's id, name, era, palette and page. Pass the id to get_aesthetic, get_references, get_prompt or compare_aesthetics.
- **List aesthetics** (`tools.internet_aesthetics_list_aesthetics.get`): Every style in short form (id, name, family, era), most popular first. Filter by family, by the decade a style started, or both. With a name or a word in hand, use search_aesthetics instead.
- **List families** (`tools.internet_aesthetics_list_families.get`): The families styles are grouped into, such as early internet and Y2K or dark and gothic, each with its id, a one-line note and how many styles it holds. Pass a family id to list_aesthetics to see its styles.
