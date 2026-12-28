# Biotu Astrology

Daily and weekly horoscopes for 12 zodiac signs, sky events and articles. English, Chinese, Korean.

Hosted MCP server `https://biotustar.com/mcp`, listed in the official MCP registry as `com.biotustar/horoscope`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Daily horoscope** (`tools.horoscope_get_daily_horoscope.get`): Daily horoscope for the 12 zodiac signs (or one sign) from Biotustar: love, work, money and health stars (1-5), lucky color, lucky item, lucky number, a one-paragraph summary and the full horoscope page url. Available from today to 6 days ahead (Taiwan time).
- **Upcoming sky events** (`tools.horoscope_get_sky_events.get`): Upcoming astrology sky events from today (Taiwan time): new moons, full moons, solar and lunar eclipses, and Mercury retrograde periods, each with the zodiac sign it falls in; plus the sun sign today and whether Mercury is retrograde now. Includes the sky calendar page url.
- **Weekly horoscope** (`tools.horoscope_get_weekly_horoscope.get`): This week's horoscope (Monday to Sunday, Taiwan time) for the 12 zodiac signs (or one sign) from Biotustar: love, work, money and health stars (1-5), lucky color, lucky item, lucky number, a one-paragraph summary and the full horoscope page url.
- **Search astrology articles** (`tools.horoscope_search_articles.search`): Search published Biotustar astrology articles (zodiac personality, love, work, life tips, monthly and yearly horoscopes). Returns title, intro and url, newest first. Use get_article_summary for section headings.
