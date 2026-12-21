# BaroWatch

Free zero-auth barometric pressure remote MCP server: 96h drop velocity, .ics & fishing alerts.

Hosted MCP server `https://barowatch.com/mcp`, listed in the official MCP registry as `com.barowatch/pressure-radar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Migraine Barometric Pressure Risk** (`tools.pressure_radar_get_migraine_pressure_risk.get`): Returns current and upcoming 72-hour barometric pressure-drop migraine risk (low/moderate/elevated/critical), peak 6-hour drop velocity (Δ6h), onset window, sea-level MSL + high-elevation ambient surface pressure, localized US AQI / Canadian AQHI, and active NOAA NWS alerts for any global city or 5-digit US ZIP code.
- **Get 72-Hour Barometric Pressure Drop Windows** (`tools.pressure_radar_get_72h_pressure_drops.get`): Lists all upcoming barometric pressure-drop trigger windows and rapid post-front rebounds over the next 72 hours crossing a threshold (default 4.5 hPa/6h) with local wall-clock timestamps, Δ3h/Δ6h drops, and a compact 6-hourly pressure timeline.
- **Get Fishing Barometric Bite Window** (`tools.pressure_radar_get_fishing_bite_window.get`): Evaluates upcoming 72-hour barometric pressure trends for bass, walleye, and inshore fishing patterns (steady_structure, prime_prefont, aggressive_front, post_front_risk), returning the best pre-front bite window, wind speed/gusts/direction, cloud cover, and plain-English angler briefing.
- **Export Barometric Alert Calendar (.ics) Feed URL** (`tools.pressure_radar_export_alert_ics_url.get`): Generates a direct subscribeable Google/Apple Calendar (.ics) URL with automated 2-hour pre-front alarms for migraine pressure drops or fishing bite windows in any resolved location.
