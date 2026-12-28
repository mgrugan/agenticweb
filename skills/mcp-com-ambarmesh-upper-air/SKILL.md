# Ambar Mesh: Live Global Upper-Air & Wind Verification

Live 10-35 km solar pico balloons, radiosondes, HF SDRs, 250 hPa jet stream & ECMWF/GFS errors.

Hosted MCP server `https://ambarmesh.com/mcp`, listed in the official MCP registry as `com.ambarmesh/upper-air`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_observatory_status** (`tools.upper_air_get_observatory_status.get`): Return live Ambar Mesh global upper-air observatory status: recent/24h solar pico balloon counts, airborne vs finished radiosonde counts, volunteer HF SDR listener count, native 0.25° ECMWF IFS vs. NOAA GFS wind scoreboard (with sample/craft counts, 95% CI, outliers excluded, and Vaisala RS41 validation), 250 hPa peak jet speed, global model disagreement peak, archive span, and data freshness.
- **get_sky_above** (`tools.upper_air_get_sky_above.get`): Answer 'What is above me right now?' for any coordinate on Earth: live native 0.25° 5-level (300–100 hPa / FL300–FL530) ECMWF IFS & NOAA GFS vertical wind/temperature/height profile, vertical wind shear & clear-air turbulence (CAT) proxy (NOT FOR NAVIGATION), nearest solar pico balloons, nearest airborne & 24h radiosondes, nearest HF SDR listeners, and open reception coverage diagnosis.
- **get_model_disagreement** (`tools.upper_air_get_model_disagreement.get`): Return the global native 0.25° |ECMWF IFS - NOAA GFS| 250 hPa wind disagreement hotspots (>18 kt) AND live physical tie-breaker events where airborne solar pico balloons or Vaisala RS41 radiosondes settled an active ECMWF vs. GFS disagreement.
- **get_reception_blindspots** (`tools.upper_air_get_reception_blindspots.get`): Map where open volunteer upper-air radio reception (HF WSPR SDR & SondeHub radiosonde stations) is missing across 7 India & Monsoon sub-corridors and global planetary regions, with nearest-receiver distances and RTL-SDR/Web-888 recruitment notes.
- **search_balloons** (`tools.upper_air_search_balloons.search`): Search and filter global solar pico balloons riding 10 to 15 km jet streams via WSPR and SondeHub Amateur. Defaults to recent flights (last 6 hours); pass window='24h' for all 24-hour tracks or window='1h' for last hour.
- **search_radiosondes** (`tools.upper_air_search_radiosondes.search`): Search operational weather radiosondes (Vaisala RS41, Meteomodem M20, iMet-4, Meisei, Changwang). Defaults to currently airborne soundings sorted by current altitude descending; pass include_finished=true to include landed/finished 24h flights.
