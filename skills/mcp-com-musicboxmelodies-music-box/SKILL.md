# Musicboxmelodies

Compose, save and print music box tunes for 15, 20 and 30-note music boxes.

Hosted MCP server `https://api.musicboxmelodies.com/mcp`, listed in the official MCP registry as `com.musicboxmelodies/music-box`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List music boxes** (`media.music_box_list_music_boxes.get`): Lists the music box types a melody can be written for, with their exact playable notes and rules. Call this before composing or validating a melody.
- **Search music box tunes** (`media.music_box_search_songs.search`): Searches the public catalog of music box tunes made by the Musicboxmelodies community. Search by song name, artist or arranger; optionally only tunes that have a version for one box type. Returns at most 20 per page.
- **List products** (`media.music_box_list_products.get`): Lists what Musicboxmelodies sells, with current prices in US dollars and delivery times: custom music box melodies, custom printable strip designs and PRO composer accounts. Orders are placed and paid by the person on the website.
- **Get the options of a product** (`media.music_box_get_product_options.get`): Lists the variations (with prices in US dollars) and the details needed to order a custom music box melody or a custom strip design. Call it before prepare_order.
