# Sonki (public catalog)

Search Sonki's online music teachers, prices and open times without signing in.

Hosted MCP server `https://sonki.co/mcp/public`, listed in the official MCP registry as `co.sonki/sonki-public`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search music teachers** (`shopping.sonki_public_search_teachers.search`): Lists online music teachers on Sonki filtered by name, specialty, intro video, instrument (piano, guitar, voice, violin, drums, music theory, and more), lesson language, price, free trial availability, child-friendly teaching, and open days or times of day in a given timezone. Returns each teacher's slug (the identifier accepted by get_teacher and get_availability), lowest rate in USD cents, rating, and profile URL.
- **List instruments and subjects** (`shopping.sonki_public_list_instruments.get`): Returns every instrument and music subject in Sonki's catalog along with its slug, parent category, and active teacher count. Slugs and names correspond to the `instrument` filter of search_teachers.
- **Match teachers by intent** (`shopping.sonki_public_match_teachers.get`): Single-call intent matcher that ranks approved, accepting teachers by instrument, language, max hourly USD budget, kids-friendly, trial availability, and free-text learning goals. Returns ranked candidates with match reasons and profile/availability URLs.
