# Printlooper

Search 3D printable designs and print shops, and work on a Printlooper account from a chat.

Hosted MCP server `https://api.printlooper.com/mcp`, listed in the official MCP registry as `com.printlooper/printlooper`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 3D designs** (`search.printlooper_search_designs.search`): Search the public Printlooper marketplace of 3D-printable designs by keyword or category. Returns titles, sizes, images and the page where a buyer can order a print or a seller can add the design to their shop.
- **Find print shops** (`search.printlooper_list_print_shops.get`): Search Printlooper print shops (the makers who print and ship orders) by location, material, lead time and multicolor capability.
- **List materials and colors** (`search.printlooper_list_materials.get`): Materials, finishes and strengths the Printlooper print shops offer, with how many shops offer each and how many colors each material comes in. Pass material, finish or color_family to list the colors, 50 at a time.
- **Order a 3D print** (`search.printlooper_how_to_order_a_print.get`): How a buyer gets their own 3D model printed and shipped: the page to upload it, accepted files, and what happens next. Use this when someone has an STL or 3MF and wants it printed.
