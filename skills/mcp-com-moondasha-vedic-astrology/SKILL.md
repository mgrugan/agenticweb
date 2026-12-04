# Moon Dasha Vedic Astrology

Vedic astrology: birth charts, 26 vargas, 7 dasha systems, Shadbala, annual charts, love score.

Hosted MCP server `https://api.moondasha.com/mcp`, listed in the official MCP registry as `com.moondasha/vedic-astrology`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a place** (`tools.vedic_astrology_find_place.search`): Look up a birthplace or event place in Moon Dasha's place data and get its place_id, coordinates and IANA time zone. Every Moon Dasha calculation that needs a place takes it as this place_id. Up to five matches, best first.
- **Planetary positions** (`tools.vedic_astrology_planetary_positions.get`): Calculate where the planets stand in the sidereal zodiac at a moment with Moon Dasha: the nine grahas with sign, degree, nakshatra and pada, dignity, retrograde and combust, when each entered its sign and when it leaves; the retrograde run of Mercury to Saturn, current or next; the ascendant when a place is given; the Moon's tithi, phase and how much of it is lit. Default: now. For another moment give a date (and a time), on the clock of the place (a place_id from find_place) or of a time_zone alone; UTC when neither is given. Set outer_planets only when the reader asks about Uranus, Neptune o
- **Planet events** (`tools.vedic_astrology_planet_events.get`): List the sky's planetary events over a window with Moon Dasha, with no birth details: every sidereal sign change (ingress) of the Sun, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu, and of the Moon when asked, to the minute; and each retrograde period of Mars, Mercury, Jupiter, Venus and Saturn with both stations, the degree of each, and the shadow before and after. Default window: the current calendar year; at most two years, from 1800 to 2199. Times on the clock of a time_zone (UTC without one). For where the planets stand at one moment use planetary_positions; for transits against a 
