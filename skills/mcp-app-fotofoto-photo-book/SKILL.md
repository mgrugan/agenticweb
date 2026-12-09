# foto foto

Turn your photos or a public iCloud Shared Album into a printed hardcover photo book.

Hosted MCP server `https://fotofoto.app/mcp`, listed in the official MCP registry as `app.fotofoto/photo-book`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get book types and shipping countries** (`media.photo_book_get_catalog.get`): List book types, shipping countries and photo requirements. Free.
- **Compare photo book prices** (`media.photo_book_compare_photo_book_prices.get`): Use this when someone asks what a photo book (Dutch: fotoboek) costs, how Foto Foto's price compares with other services, how long delivery takes or the last day to order for Christmas, or which services sell a layflat book, a linen cover or fine-art paper. Prices one book (binding, cover, paper, pages) at Foto Foto and at albelli, CEWE, Fotofabriek, Pixum, smartphoto, Kruidvat, Profotonet and Saal Digital, cheapest first, with each service's published delivery time and Christmas order-by date and the page each price was read from. List prices in euros with VAT, without shipping or discounts. 
- **Pick photos for a photo book** (`media.photo_book_start_photo_book.get`): Use this when someone wants to make a printed photo book (Dutch: fotoboek) or photo album but has not shared any photos yet. Shows a card where they pick the photos, in order, right here. Nothing is ordered or charged.
