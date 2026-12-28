# FabbyPrints — 3D prints and 3D printing

Ready-made 3D prints and custom 3D printing: prices, materials, cart totals, delivery (EU studio)

Hosted MCP server `https://fabbyprints.com/mcp`, listed in the official MCP registry as `com.fabbyprints/shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ready-made 3D prints** (`tools.shop_search_products.search`): Search the FabbyPrints catalogue of ready-made 3D prints (figurines, articulated animals, keychains, décor, desk organisers, boxes, planters) with prices for the delivery country. Use it when someone looks for a 3D printed gift or gadget.
- **Catalogue categories and themes** (`tools.shop_list_categories.get`): Categories and gift themes of the catalogue with the number of products and links.
- **Choose a 3D printing material** (`tools.shop_choose_material.get`): Materials (PLA, PLA Matte/Silk, PETG, ASA, ABS, TPU, PA-CF), print qualities and a recommendation for the intended use. Use it for questions such as "which filament for outdoor use?".
- **Estimate the price of a custom 3D print** (`tools.shop_estimate_custom_print.get`): Indicative price and dispatch time for printing a customer’s own model, based on its dimensions in millimetres, material, quality and quantity. The exact price needs the STL, 3MF or OBJ file: send the customer to the calculator link in the answer.
- **Delivery prices and times** (`tools.shop_get_delivery_info.get`): Courier prices by parcel weight (EU countries, VAT included), dispatch and delivery times for a country. Outside the EU the courier cost is quoted after the order.
- **About FabbyPrints** (`tools.shop_get_company_info.get`): Facts about the studio: services, printers, materials, largest print size, minimum order, volume pricing, returns, payments, privacy of files, contact and links to the FAQ and guides.
