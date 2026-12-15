# IPP Music

Cheer music catalog, custom mix info, policies, cheer knowledge, competition results. Read-only.

Hosted MCP server `https://mcp.ippmusic.com/mcp`, listed in the official MCP registry as `com.ippmusic.mcp/ipp-music`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search premade mixes** (`shopping.ipp_music_search_mixes.search`): Search IPP Music's premade mixes. Returns mix families (one mix in all its lengths) with price, page link and preview audio link per length. Filter by length (e.g. 2:30), type (cheer, halftime, tryout, pom, dance, christian, gameday), vibe, theme, division, artist (in the style of), team (sounds like a team or gym), genre, vocals and max_price. Past-season mixes are included by default and are labeled as-is, 40% off. Use list_facets to see valid filter values.
- **Find similar premade mixes** (`shopping.ipp_music_similar_mixes.get`): Find premade mixes similar to a given mix (id, slug, SKU or name) or to a plain description such as 'fierce, all-girl, senior'. Ranked by shared sound, vibe, theme and division.
- **List mix filter values** (`shopping.ipp_music_list_facets.get`): List the values you can filter mixes by (types, lengths, vibes, themes, divisions, artists, teams, gyms, genres, vocals) with the number of mix families for each.
- **Custom cheer mix packages and prices** (`shopping.ipp_music_get_custom_packages.get`): Custom cheer mix packages: Standard, Advanced, Elite, Semi-Custom and Full Custom, with the price for each mix length, the order link, and what each includes (quoted from the Policies page). Optional tier and length filters.
- **Add-ons for premade mixes** (`shopping.ipp_music_get_premade_addons.get`): Add-ons that customize a premade mix (team-name voiceover, sound effects, song swap, tempo, split, rush and more) with prices and links.
- **Quote the Policies and Procedures page** (`shopping.ipp_music_get_policy.get`): Return sections of IPP Music's Policies and Procedures page word for word, with the page link. Topics include booking, packages, song selection, licensing, relicensing, premade mixes, payment, refunds, delivery and communication. Call with no topic to list the sections. Quote the text; never reword it.
