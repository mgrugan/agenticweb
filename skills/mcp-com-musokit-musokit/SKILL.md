# MusoKit music tools

Chords, scales, transposition, capo and tempo maths, with links to free interactive music tools.

Hosted MCP server `https://musokit.com/mcp`, listed in the official MCP registry as `com.musokit/musokit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Tempo to milliseconds** (`media.musokit_bpm_to_ms.get`): Note lengths in milliseconds (straight, dotted, triplet) for a tempo, for setting delay, reverb pre-delay and LFO times.
- **Link to a music tool** (`media.musokit_open_music_tool.get`): Returns a ready-to-open link to a free MusoKit tool, preset where possible: a tuner for a specific instrument or tuning, a metronome at a tempo, a tone at a frequency, etc. Use when the user needs to actually tune, keep time or hear something.
