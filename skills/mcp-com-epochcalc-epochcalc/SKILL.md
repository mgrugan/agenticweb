# Epoch Calculator

Unix timestamps, DST-aware time zone conversion, durations, cron schedules, and holiday countdowns

Hosted MCP server `https://epochcalc.com/mcp`, listed in the official MCP registry as `com.epochcalc/epochcalc`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current time** (`tools.epochcalc_time_now.get`): The current time: Unix epoch in seconds and milliseconds, ISO 8601, and the local wall-clock time in a given IANA time zone with its current UTC offset and DST status. Use this before any relative date reasoning.
- **Epoch arithmetic** (`tools.epochcalc_epoch_math.get`): Add to or subtract from a Unix timestamp in calendar-aware units (years, months, weeks, days, hours, minutes, seconds) in a time zone, e.g. "now + 30 days" or "1748736543 - 3 months". Returns the resulting timestamp in every format.
- **Days until an event** (`tools.epochcalc_days_until.get`): Countdown to a holiday or to a date: days, hours and minutes remaining, and the next occurrence date. Pass an event slug (e.g. "christmas", "thanksgiving", "easter", "super-bowl") or a date (YYYY-MM-DD). Call with no arguments to list the known events.
