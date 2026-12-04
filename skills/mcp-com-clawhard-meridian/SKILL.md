# Meridian

Convert times between zones with daylight saving right, see who is awake, find meeting slots.

Hosted MCP server `https://meridian.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/meridian`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Offset, abbreviation and daylight saving changes for a zone** (`search.meridian_meridian_zone_info.get`): Use when you need to answer "what is the UTC offset of X", "does X observe daylight saving" and "when do the clocks change". Returns the current offset and abbreviation, whether the place observes DST, every clock change in the year with exact local before and after times, and the next change. Abbreviations like IST or CST are ambiguous, so the answer says which zone was used.
