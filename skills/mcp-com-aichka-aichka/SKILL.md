# AICHKA

Start photo albums with a QR code, make QR codes and find printable posters on aichka.com.

Hosted MCP server `https://aichka.com/mcp`, listed in the official MCP registry as `com.aichka/aichka`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Services and prices** (`search.aichka_get_services_and_prices.get`): Returns what AICHKA (aichka.com, a Ukrainian site) offers and the current prices in hryvnias: digital photo album with a QR code, 3D museum of photos, printable posters, e-books, free QR codes.
- **Start a photo album** (`search.aichka_start_photo_album.get`): Returns a link to the aichka.com album builder with the album title and story already filled in, and the price for the given number of photos. The person then adds photos, checks the preview and pays on the site. Creates no order and stores nothing.
- **Start a 3D museum** (`search.aichka_start_3d_museum.get`): Returns a link to the aichka.com builder of a 3D museum (a virtual hall with up to 10 photos in frames) with the title and text already filled in. The person adds photos, walks through the hall and pays on the site. Creates no order and stores nothing.
- **Find posters** (`search.aichka_find_posters.search`): Searches the printable posters of aichka.com by theme, room or colour and returns titles, prices, pictures and page links. Search words work best in Ukrainian.
- **List e-books** (`search.aichka_list_books.get`): Returns the e-books sold on aichka.com (in Ukrainian): title, what the book is about, number of pages, price and page link.
