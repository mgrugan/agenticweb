# Haishoku Sōkan

Sanzō Wada's 581 colour palettes, with light and dark interface colours for apps and websites.

Hosted MCP server `https://www.haishokusokan.com/api/mcp`, listed in the official MCP registry as `com.haishokusokan/haishoku-sokan`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find palettes** (`tools.haishoku_sokan_find_palettes.search`): Find the palettes that best fit a need, across both of Sanzō Wada's volumes (581 palettes) unless you pass volume. Filters, all optional and combined: near (a brand or reference color as hex; ranks palettes by how close their nearest Wada color is), similar_to (a palette label such as II-037 or #012; ranks the other palettes by how alike they look), color (a Wada color the palette must contain, by name, in either volume), hues (color families the palette must contain, such as ["blue"] or ["green", "brown"]), tone (light, dark, muted or vivid), temperature (warm, cool or mixed), text_pair (true
- **List palettes** (`tools.haishoku_sokan_list_palettes.get`): List Sanzō Wada's numbered color combinations from one volume: Volume 1 (#001 to #348, the default) or Volume 2 (II-001 to II-233). Each result has the palette number, its label and its Wada colors by name and hex, unchanged and credited to Wada. Filter by size (Volume 1 has 2 to 4 colors, Volume 2 has 2 to 9) and by a Wada color the palette contains. Without filters a volume is about 50,000 characters; limit and offset read it in pages. Interface colors are derived by Haishoku Sōkan from the palette and are not Wada colors.
- **List Wada colors** (`tools.haishoku_sokan_list_colours.get`): List the Wada colors of one volume: the 159 in Sanzō Wada's A Dictionary of Color Combinations (Volume 1, the default) or the 171 in its Vol. 2 (Volume 2), with id, name, hex, the book's CMYK and the numbers of that volume's palettes that use each. Values are unchanged and credited to Wada.
