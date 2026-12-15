# Burgundy

Turn an AI image into a real hand-painted canvas, with sizes that fit and exact prices.

Hosted MCP server `https://burgundy.app/api/mcp`, listed in the official MCP registry as `app.burgundy/paint`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check physical artwork options** (`tools.paint_get_physical_artwork_capabil.get`): Returns Burgundy's current size, image file and finishing request limits. No account is needed.
- **Prepare to submit artwork** (`tools.paint_get_physical_artwork_submiss.get`): Returns private account handoff steps for artwork created in any image app.
- **Bring artwork into Creator Studio** (`tools.paint_get_creator_studio_handoff.get`): Returns Creator Studio import steps when Burgundy has a public Creator Studio link.
- **Browse curated Burgundy art** (`tools.paint_list_curated_artworks.get`): Read the public Burgundy Studio artwork catalog, including MUSIC works. Prices are artwork-only and every work is inquiry-only; this tool cannot place an order.
- **Explore art for your space** (`tools.paint_get_art_advisor_guide.get`): Start Burgundy art advice or creative direction. Explains how to discuss a room photo, discover preferences, compare artist listings and develop a new creation. No account data, image transfer, generation, credit spend or saved project.
- **Find artwork for a room** (`tools.paint_find_art_for_space.search`): Get current public artist listing candidates and custom-painting starting prices for a room brief, artwork budget and optional measured wall size. Use a short style/color query, not a photo URL, address or full conversation. The host chooses and explains recommendations. Does not save, generate, reserve or buy art.
