# Astro Yuvam Astrology

Birth charts, current sky, horary questions and numerology from real sky positions. No sign-in.

Hosted MCP server `https://astro-rapor.onrender.com/mcp`, listed in the official MCP registry as `com.astroyuvam/astrology`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current Sky** (`tools.astrology_current_sky.get`): Use this when the user asks about the sky right now: where the planets are today, which planets are retrograde now, what sign the Moon is in or today's Moon phase. Shows sign and degree of every planet, retrogrades, the Moon phase and the element balance of the sky, with a chart wheel. Not for past or future dates or for a person's birth chart.
- **Message Style by Sign** (`tools.astrology_message_style_by_sign.get`): Use this when the user mentions a short text message such as 'fine', 'ok', 'as you wish', 'never mind' or 'I'm busy' and wants a light astrology take on it. Shows, for these five example messages, how a Mercury sign tends to write and what a Moon sign tends to like, with a sample reply to copy. The user picks the birth date inside the card. Opens an interactive card. Symbolic interpretation, not prediction.
- **Sky Mini Games** (`tools.astrology_sky_mini_games.get`): Use this for quick sky games that need no birth details. Choose one: guess_my_mind (the user thinks of a topic and the sky of this minute guesses it); surname_change (how a changed surname changes the name number; the names are typed inside the card); answer_notebook (a notebook on the user's own device to check later whether an answer came true). Opens an interactive card. Symbolic interpretation, not prediction.
