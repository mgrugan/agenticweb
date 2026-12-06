# Astramiga

Astrology computed, not guessed: birth charts, compatibility, transits, houses, Chiron, ephemeris.

Hosted MCP server `https://astramiga.com/api/mcp`, listed in the official MCP registry as `com.astramiga/astrology`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Sky of the coming days** (`tools.astrology_sky.get`): For anyone: the Moon tonight (phase, light, sign) and what happens in the sky over a window: new and full moons, planets changing sign, retrograde and direct stations (Mercury retrograde…), eclipses. Exact UTC instants.
- **Ephemeris at an instant (astrologer data)** (`tools.astrology_ephemeris.get`): For astrologers: apparent geocentric tropical longitude, sign, degree, daily speed and retrograde flag of the ten bodies and the mean North Node at one instant (default now), within 1′ of the Swiss Ephemeris. Add a place to get the ascendant and midheaven of that instant.
