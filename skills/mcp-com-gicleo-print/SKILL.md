# Gicleo – Fine Art Printing

Price giclée prints, framed prints and canvas from Gicleo (Warsaw) and get a link to order.

Hosted MCP server `https://gicleo.com/wp-json/gcl/v1/mcp`, listed in the official MCP registry as `com.gicleo/print`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gicleo offer: papers, frames, canvas, foam** (`shopping.print_list_offer.get`): Returns what Gicleo prints: product types, every paper and canvas in the offer (key, name, finish, uses, weights, max short side), frame colours and formats with passe-partout options, canvas size limits and edge options, foam boards, production times, shipping notes and ICC profiles for soft proofing. Call this first to know valid keys for get_quote.
- **Check if an image is sharp enough** (`shopping.print_check_image_resolution.get`): Given the image size in pixels and a target print size in cm, returns the effective resolution (ppi), a verdict and the largest recommended sizes. Use the pixel size of the ORIGINAL file, not of a chat preview.
- **Search gicleo.com** (`shopping.print_search_site.search`): Searches the text of all gicleo.com pages: FAQ, shipping (carriers, costs, countries, times), returns and complaints, terms, file preparation (formats, colour spaces, bleed, soft proofing), about giclée, Akademia Gicleo guides, B2B partnership, artists, museums, galleries, gift and sample products, contact, studio address and pickup. Use it for any question that list_offer and the other tools do not answer, BEFORE saying Gicleo does not offer something or that you do not know. Query in Polish keywords (the site is in Polish), e.g. "wysyłka zagranica koszt", "zwrot reklamacja", "odbiór osobisty
