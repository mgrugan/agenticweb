# Forme Gallery editions

Forme Gallery: online gallery for numbered editions of art made with AI, file and paper, no NFTs.

Hosted MCP server `https://formegallery.com/mcp`, listed in the official MCP registry as `com.formegallery/editions`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the artists of Forme Gallery** (`tools.editions_list_artists.get`): The five artists of Forme Gallery with their line, method and a link. The artists are figures made with AI, not persons; the gallery says so with every work.
- **Search the works for sale** (`tools.editions_search_works.search`): Works of Forme Gallery with title, artist, series, year, file format, edition size, price (EUR 24 digital file, VAT included), an image link and the order link. Filter by artist (name or slug), series or a word in the title or description.
- **Editions, price, delivery and licence** (`tools.editions_editions_and_terms.get`): What a buyer gets: the digital file, the numbered edition of 25, the certificate, the licence (for yourself, not for resale or AI training), delivery by personal link right after payment, the work on paper later, the seller and the terms of sale.
