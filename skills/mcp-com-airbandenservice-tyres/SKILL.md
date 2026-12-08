# AIR Bandenservice Haarlem

Car tyres in Haarlem, NL: search by size, all-in prices, fitting slots, order and pay via Mollie.

Hosted MCP server `https://www.airbandenservice.com/mcp`, listed in the official MCP registry as `com.airbandenservice/tyres`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Shop details, delivery and fitting prices** (`search.tyres_get_shop_info.get`): Address, opening hours, phone, delivery fee, fitting price per tyre, payment methods and links to the Terms and privacy policy. No side effects.
- **Days with room for fitting** (`search.tyres_list_fitting_days.get`): Workshop days that still have room for fitting, in the next 4 weeks. No side effects.
