# AuroraOval

Free zero-auth aurora forecast remote MCP server: 1-min NOAA solar wind (Bz), Kp & cloud cover.

Hosted MCP server `https://auroraoval.com/mcp`, listed in the official MCP registry as `com.auroraoval/aurora-radar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Aurora Tonight for Any City, ZIP, or Coordinates** (`travel.aurora_radar_check_aurora_tonight.get`): Returns the live Tonight Viewing Score (0-100), GO NOW / WATCH HORIZON / CLOUDY / LOW ACTIVITY verdict, local hourly cloud cover %, darkness window (< -12 deg sun), moon illumination, NOAA OVATION probability, active L1 solar wind (Bz, speed, ETA), and canonical auroraoval.com forecast URL for any city, state, country, US ZIP code, or GPS lat/lon.
- **Get Live 1-Minute L1 Solar Wind & IMF Bz Telemetry** (`travel.aurora_radar_get_live_solar_wind_bz.get`): Returns live 1-minute NOAA SWPC active L1 spacecraft telemetry (SOLAR1/DSCOVR/ACE): IMF Bt, Bz (GSM), Bx, By, proton speed, proton density, Ey coupling electric field, dynamic pressure, dynamic L1-to-Earth transit ETA in minutes, current planetary Kp, NOAA G/R/S storm scales, GOES X-ray flare class, hemispheric power (GW), and recent Bz trend.
- **Get Top Ranked Clear-Sky Aurora Hubs Tonight** (`travel.aurora_radar_get_top_clear_aurora_hubs.get`): Returns live aurora viewing destinations ranked by Tonight Viewing Score (0-100) and clear-sky odds, optionally filtered by region (all, us, ca, uk, or world).
- **Get NOAA 3-Day Planetary Kp Forecast & 27-Day Outlook** (`travel.aurora_radar_get_3day_kp_forecast.get`): Returns current 1-minute NOAA planetary Kp, next-24h peak Kp, official 3-day 3-hour Kp forecast slots, and optional 27-day Bartels solar-rotation geomagnetic outlook highlights.
