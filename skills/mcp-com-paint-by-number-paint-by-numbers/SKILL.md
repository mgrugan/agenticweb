# Paint by Numbers Generator

Turn any photo into a printable paint-by-numbers template with a numbered colour key.

Hosted MCP server `https://mcp.paint-by-number.com/mcp`, listed in the official MCP registry as `com.paint-by-number/paint-by-numbers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a photo upload link** (`tools.paint_by_numbers_get_photo_upload_link.get`): Get a web page link where the person can upload a photo from their phone or computer. The page then shows an image URL to paste back into the chat, for use with create_paint_by_numbers. Use this when the photo is only on the person's device.
