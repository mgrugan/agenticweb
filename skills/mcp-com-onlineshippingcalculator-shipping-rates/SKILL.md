# Shipping Rates & Postage Calculator

Live USPS, UPS & FedEx shipping rates plus USPS postage and stamp prices. Free, no API key.

Hosted MCP server `https://onlineshippingcalculator.com/api/mcp`, listed in the official MCP registry as `com.onlineshippingcalculator/shipping-rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get USPS postage price** (`developer.shipping_rates_get_postage_price.get`): Get the current USPS First-Class postage price for a letter, large envelope (flat), or postcard mailed within the US — including how many Forever stamps to put on it and an exact combination of stamp denominations that covers the postage with no waste. Prices are zone-independent (same anywhere in the US). For boxes and parcels use get_shipping_rates instead.
