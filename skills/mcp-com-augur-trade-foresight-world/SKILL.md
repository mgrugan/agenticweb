# A.U.G.U.R Foresight · World

Weather, geocoding, FX rates, holidays, time zones, countries, earthquakes, sun and moon.

Hosted MCP server `https://augur-trade.com/foresight/mcp/world`, listed in the official MCP registry as `com.augur-trade/foresight-world`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Currency exchange rates** (`travel.foresight_world_fx_rates.get`): Official exchange rates for 30 major currencies (European Central Bank reference rates): latest or any date since 1999, convert an amount, or a time series. Frankfurter API over ECB reference rates, published each working day ~16:00 CET. For crypto use crypto_price. Price: free. Errors: returns isError with a message for invalid input or an upstream failure (not charged).
- **Time zones + date math** (`travel.foresight_world_time_convert.get`): Current time in any time zones, convert a time between zones (DST-correct), and date arithmetic: add/subtract durations, days between dates, weekday, ISO week, Unix time. Computed locally from the IANA time-zone database — no rate limits, exact. Zones are IANA names (America/New_York, Asia/Tokyo, UTC). Price: free. Errors: returns isError with a message for invalid input or an upstream failure (not charged).
