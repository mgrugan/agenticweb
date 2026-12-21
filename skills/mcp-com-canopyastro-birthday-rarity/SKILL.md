# Canopy Birthday Rarity

How rare a birth chart was over 2,000 years, a birthday's U.S. rank, and search of canopyastro.com.

Hosted MCP server `https://canopyastro.com/api/birthday-rarity/mcp`, listed in the official MCP registry as `com.canopyastro/birthday-rarity`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Birthday rarity** (`search.birthday_rarity_birthday_rarity.get`): How rare one birth was, two ways. Sky: Canopy's astrology engine compares the birth chart (zodiac signs of the Sun, Moon and five classical planets; with a birth time also the rising sign and whole-sign houses) with every minute from the year 26 to 2025. Date: its rank among the 366 calendar dates by average U.S. births, 2000 to 2014. Use it when someone asks how rare their birthday, birth chart, a placement, stellium, aspect or pattern is, or when else the planets stood in the same signs; not for births after 2025. It needs the local birth date and clock time (null if unknown) and the birthpl
- **Search Canopy** (`search.birthday_rarity_search_canopy.search`): Searches the pages of canopyastro.com, Canopy's website on astrology in the classical Arabic tradition, and returns short passages from the best-matching pages, each with the page's title and its canopyastro.com address. Use it when someone asks about a subject the site covers, such as the signs, planets, houses, aspects, lots, lunar mansions, fixed stars, the astrologers of that tradition, or the site's calculators. It searches only canopyastro.com, not the wider web. The search text is used to find the matching passages.
