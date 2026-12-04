# Herofab marketplace image rules

Product-image rules of marketplaces and ad platforms, from official pages, with an image spec check.

Hosted MCP server `https://app.herofab.app/mcp`, listed in the official MCP registry as `app.herofab/marketplace-image-rules`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Marketplace image requirements** (`shopping.marketplace_image_ru_get_image_requirements.get`): Official product-image rules of a marketplace or ad platform such as Amazon, eBay, Etsy, Shopify, Walmart, TikTok Shop or Google Shopping (size, file size, formats, main-image background and fill), each read from the platform's own help page, with the source and the day it was read. Omit platform to list all platforms. It does not test an image: with a photo link use check_image_url, with known dimensions use check_image_spec.
- **Check an image against marketplace rules** (`shopping.marketplace_image_ru_check_image_spec.get`): Check an image's width, height, format and file size, and its declared main-image background and product fill, against a platform's published rules (Amazon, eBay, Etsy, Shopify, Walmart and others). Returns pass, the failing rules, notes, the rules that need the photo itself, and a link to fix the image. Use it when the dimensions are known; it never sees the photo, so background and fill are only as declared. When the photo is at a public https link, use check_image_url instead.
