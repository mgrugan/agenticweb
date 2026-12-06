# Gicleo – Fine Art Printing

Price giclée prints, framed prints and canvas from Gicleo (Warsaw) and get a link to order.

Hosted MCP server `https://gicleo.com/wp-json/gcl/v1/mcp`, listed in the official MCP registry as `com.gicleo/print`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gicleo offer: papers, frames, canvas, foam** (`shopping.print_list_offer.get`): Returns what Gicleo prints: product types, every paper and canvas in the offer (key, name, finish, uses, weights, max short side), frame colours and formats with passe-partout options, canvas size limits and edge options, foam boards, production times and shipping notes. Call this first to know valid keys for get_quote.
- **Check if an image is sharp enough** (`shopping.print_check_image_resolution.get`): Given the image size in pixels and a target print size in cm, returns the effective resolution (ppi), a verdict and the largest recommended sizes. Use the pixel size of the ORIGINAL file, not of a chat preview.
