# Get Chinese Astrology

BaZi, zodiac year, compatibility, five elements, Kua, I Ching, Zi Wei and Flying Stars charts.

Hosted MCP server `https://getchineseastrology.com/api/mcp`, listed in the official MCP registry as `com.getchineseastrology/get-chinese-astrology`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **I Ching reading** (`tools.get_chinese_astrolog_cast_i_ching.get`): Reads an I Ching hexagram from six line values, bottom line first: 6 is a changing Yin line, 7 a Yang line, 8 a Yin line and 9 a changing Yang line. Without line values it makes a random three-coin cast. Returns the primary and relating hexagrams, the changing lines and their classical texts.
- **Annual flying stars** (`tools.get_chinese_astrolog_get_flying_stars.get`): Returns the annual Flying Stars chart for a year: the star in each of the nine palaces, the centre star and the moment Li Chun begins the year. The grid has south at the top.
