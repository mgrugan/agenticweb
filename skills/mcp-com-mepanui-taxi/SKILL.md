# Mepanui Taxi (מי פנוי מוניות)

Book a taxi in Israel through local stations. Ashdod pilot; the passenger confirms on WhatsApp.

Hosted MCP server `https://mepanui.com/mcp`, listed in the official MCP registry as `com.mepanui/taxi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a city** (`media.taxi_check_service_area.get`): Check whether online taxi booking is open in an Israeli city. If it is not, returns how to order by phone (the local station line on mepanui.com). Read-only.
