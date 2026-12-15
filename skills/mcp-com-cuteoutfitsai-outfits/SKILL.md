# Cute Outfits AI: Clothes Changer

Browse AI outfit styles, cute outfit idea galleries, prices and virtual try-on links.

Hosted MCP server `https://cuteoutfitsai.com/mcp`, listed in the official MCP registry as `com.cuteoutfitsai/outfits`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List outfit styles** (`tools.outfits_list_styles.get`): List the outfit styles the AI can dress a photo in (e.g. coquette, old money, Y2K, streetwear, matching couple outfits). Each has a preview image and a link that opens the try-on with that style selected.
- **List cute outfit idea galleries** (`tools.outfits_list_outfit_galleries.get`): Outfit idea galleries by occasion or season (Christmas, winter, fall, summer, school, work, casual, concert, for women, matching couple). Use get_outfit_gallery for the looks in one.
- **Get a cute outfit gallery** (`tools.outfits_get_outfit_gallery.get`): The looks in one gallery: name, the pieces it is made of, a photo, and a link to try that look on your own photo.
- **Get pricing** (`tools.outfits_get_pricing.get`): The free watermarked preview for signed-in users, credit packs (one-time, no subscription) and how many credits one outfit image costs.
