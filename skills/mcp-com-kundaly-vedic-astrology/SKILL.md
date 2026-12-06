# Kundaly — Vedic astrology

Vedic astrology, computed: birth star, monthly forecast, panchang and festivals. For reflection.

Hosted MCP server `https://kundaly.com/mcp`, listed in the official MCP registry as `com.kundaly/vedic-astrology`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's panchang** (`travel.vedic_astrology_panchang.get`): The Hindu almanac (panchang) for a day at New Delhi (IST): the five limbs (vāra, tithi, nakshatra, yoga, karana), sunrise and sunset, Rahu Kaal, Yamaganda and Gulika, Abhijit, and the day's chaughadia. With a birth_star, also that star's tārā for the day. date: "today" or YYYY-MM-DD (within a year either way). birth_star: optional nakshatra name.
- **Festivals ahead** (`travel.vedic_astrology_festivals.get`): Hindu festivals and observances (vratas) in the coming week or month, dated by the tithi at sunrise in India (IST). horizon: "week" or "month".
