# Makan Box

Custom printed food boxes: box styles, boards and finishes, artwork checks and design links.

Hosted MCP server `https://www.makanbox.com/mcp`, listed in the official MCP registry as `com.makanbox/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List box styles** (`tools.mcp_list_box_styles.get`): List the custom printed food box styles Makan Box draws to the millimetre: cake, pastry, kuih, cookie, tart and mooncake boxes and bento sleeves. Each style is a parametric structure (straight tuck end carton, reverse tuck end carton or sleeve) with sample inside sizes and the size limits the engine can draw. Use it first to pick a style, then call get_dieline for the flat layout.
- **List materials and finishes** (`tools.mcp_list_materials_and_finishes.get`): List the boards (materials) and finishes Makan Box offers for its box styles, from the live shop catalogue, with board thickness. Never includes prices or costs. When the catalogue has no published products yet it says so and returns the reference board used for dielines.
- **Get a design or quote link** (`tools.mcp_get_design_link.get`): Get the links to take a box forward on makanbox.com: the style page, the online designer prefilled with the inside size (when that style is configurable online), and a prefilled quote request email. Creates nothing and charges nothing; the person opens the link, reviews it and decides.
