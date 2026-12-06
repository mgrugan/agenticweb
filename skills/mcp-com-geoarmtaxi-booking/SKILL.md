# GeoArm Taxi — Tbilisi ⇄ Yerevan rides

Book shared or private rides between Tbilisi and Yerevan: live prices, schedule, booking requests.

Hosted MCP server `https://geoarmtaxi.com/mcp`, listed in the official MCP registry as `com.geoarmtaxi/booking`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prices, departure points and times** (`media.booking_get_prices_and_schedule.get`): The live GeoArm Taxi offer for rides between Tbilisi (Georgia) and Yerevan (Armenia): currencies; per car type (sprinter = a seat on the scheduled minibus, minivan, sedan) the seats, the price per passenger and the whole-vehicle price when there is one; the departure points (ids and English names) and departure times per direction; and the key facts. Read it before create_booking.
