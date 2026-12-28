# Mysticology

Free horoscopes, tarot, compatibility, numerology, Chinese zodiac, birth charts and visual cards.

Hosted MCP server `https://mysticology.app/mcp`, listed in the official MCP registry as `app.mysticology/mysticology`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Horoscope** (`tools.mysticology_horoscope.get`): Today's, this week's or this month's horoscope for one zodiac sign, already written by Mysticology's Oracle. Use when someone asks for their horoscope or what the stars say for a sign. Each text is written once for its period: if today's is not written yet, yesterday's comes back with stale true, and a period with no text yet answers available false with the link where it will appear. If you only know a birthday, call birth_chart_facts or work out the sun sign first. In apps that show cards, the answer also comes as a small visual card; the text answer is complete without it.
- **Card of the day** (`tools.mysticology_card_of_the_day.get`): The tarot card of the day on Mysticology, the same for everyone, with its short meaning for today. Use when someone asks for a card of the day or a daily tarot pull. Today is the site's own day, and the name, keywords and meaning come in the language asked; before the day's card is chosen, available is false. For the card's full upright and reversed meaning, call tarot_card_meaning with the card id it returns. In apps that show cards, the answer also comes as a small visual card; the text answer is complete without it.
