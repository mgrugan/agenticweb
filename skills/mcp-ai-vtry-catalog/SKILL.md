# Vtry Catalog

Plan clothing photos, calculate crop and padding, and compare garment and model images.

Hosted MCP server `https://vtry.ai/mcp`, listed in the official MCP registry as `ai.vtry/catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan clothing photos for a listing** (`shopping.catalog_plan_garment_shoot.get`): Build an ordered, garment-specific shot list with camera direction, file naming, checks, a count across products and a matching downloadable CSV plan. Use for clothing listing, lookbook or resale photography.
- **Check a product photo crop** (`shopping.catalog_check_photo_frame.get`): Calculate final pixels, centered crop loss, padding and enlargement for a product photo from its dimensions. Use pixels only. This measures the frame, without detecting the item or reading a file.
- **Compare garment and model photos** (`shopping.catalog_compare_garment_views.get`): Return the actual Vtry sample images in order with a visual inspection checklist. Choose a red trench coat, an indigo denim jacket or an emerald wrap dress. These are fixed AI examples, not a custom try-on or size recommendation.
