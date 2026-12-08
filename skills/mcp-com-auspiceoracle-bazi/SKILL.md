# Auspice — Chinese Classics & Tao

Verified Chinese classics for hard decisions, plus BaZi chart, day pillar and Chinese zodiac tools.

Hosted MCP server `https://auspiceoracle.com/mcp/bazi`, listed in the official MCP registry as `com.auspiceoracle/bazi`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chinese zodiac by birth date (Lichun vs Lunar New Year)** (`tools.bazi_chinese_zodiac.get`): Returns the Chinese zodiac animal and year pillar for a birth date under both rules in use: the BaZi rule, where the year changes at Lichun (the start of spring, around February 4), and the Lunar New Year rule used by most zodiac sites and calendars. For births in January and early February the two often disagree; the result says whether they do, gives the exact Lichun moment and the Lunar New Year date for that year, and explains the difference. Also returns the day master for the same date (the day pillar, which BaZi reads as the person). Birth time and time zone are optional and matter only
- **Day pillar for a date · 日柱** (`tools.bazi_day_pillar.get`): Returns the BaZi day pillar (stem-branch of the sixty-day cycle) for a Gregorian date, or for today if no date is given. For a birth date this is also the day master, the centre of a BaZi chart, which needs only the date. Includes the stem element, branch animal, hidden stems, Na Yin, the day-master image and motto, the month and year pillars, the solar term in effect and the lunar date, plus a note on the 11 pm day-change convention. Deterministic calendar facts from the Auspice Oracle engine, 1900–2100; no interpretation or prediction.
