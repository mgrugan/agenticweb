# Lamplight Daily Verse

Today's Bible verse and any verse lookup in the KJV and World English Bible, word for word.

Hosted MCP server `https://lamplightverse.com/mcp`, listed in the official MCP registry as `com.lamplightverse/daily-verse`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bible verse of the day** (`search.daily_verse_verse_of_the_day.get`): Get the Bible verse of the day from Lamplight (https://lamplightverse.com), in the King James Version (KJV) or the World English Bible (WEB). Verses come from a fixed list of daily verses, one per calendar day, and the day turns over at midnight US Eastern. Pass date (YYYY-MM-DD) for yesterday, today or tomorrow to match the reader’s own day. The text is the scripture stored on the site, word for word. License: KJV: Public domain outside the United Kingdom; WEB: Dedicated to the public domain. data_updated_at is the date of the verse.
- **Reflection and prayer for the verse of the day** (`search.daily_verse_todays_reflection.get`): Get the short reflection and one-line prayer Lamplight (https://lamplightverse.com) shows for a day’s verse, with the verse in the KJV (license: Public domain outside the United Kingdom). Reflections are written with help from AI tools and checked against each verse; the scripture itself is never AI-written. They change once a day, at midnight US Eastern. Pass date (YYYY-MM-DD) for yesterday, today or tomorrow. data_updated_at is the date of the verse.
