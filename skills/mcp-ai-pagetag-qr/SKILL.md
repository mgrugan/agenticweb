# Pagetag QR codes

Static QR codes to print, made by your AI assistant. From Pagetag: editable QR and NFC tag pages.

Hosted MCP server `https://mcp.pagetag.ai/mcp`, listed in the official MCP registry as `ai.pagetag/qr`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List QR content types** (`tools.qr_list_qr_types.get`): List the ready-made content types for create_qr_code (Wi‑Fi login, contact card, payment apps, Google review link, WhatsApp, calendar event and more) with the fields each one takes. Pass `type` to get one type only.
- **Check a QR code’s print size** (`tools.qr_check_qr_print_size.get`): Check whether a QR code with this content will scan when printed at a given width and read from a given distance. Returns the grid size, the size of one square, the smallest width that works, and what to change if it is too small. Use it before a code goes on a sticker, card, sign or poster.
