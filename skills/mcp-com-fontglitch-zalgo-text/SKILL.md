# FontGlitch Zalgo Text

Zalgo / glitch text generator plus 17 Unicode fancy font styles (bold, cursive, gothic, bubble).

Hosted MCP server `https://fontglitch.com/mcp`, listed in the official MCP registry as `com.fontglitch/zalgo-text`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Make zalgo glitch text** (`tools.zalgo_text_zalgo_text.get`): Turn text into creepy zalgo / glitch text with combining marks above, through and below each letter. Use `intensity` (light, medium, heavy) or exact 0-100 `above`/`mid`/`below`. Same `seed` gives the same output. Returns a renderability estimate: heavy text may get trimmed on some apps.
- **Style text with Unicode fonts** (`tools.zalgo_text_fancy_text.get`): Convert text to Unicode "fonts" (bold, italic, cursive, gothic, bubble, small caps, wide, strikethrough and more). Pass `style` for one, or omit it for all 17.
