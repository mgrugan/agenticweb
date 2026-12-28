# fourtothefloor

Make dance music: search 28,000+ free samples and write full songs to play, edit and share

Hosted MCP server `https://fourtothefloor.app/mcp`, listed in the official MCP registry as `app.fourtothefloor/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get library overview** (`media.mcp_get_library_overview.get`): What the sample library holds: its categories with how many loops and one-shots each has, and its packs with what's in them.
- **Search samples** (`media.mcp_search_samples.search`): Search the sample library by words, category, loop or one-shot, key, note and pack. All are optional and combine. Answers sample IDs with key, length, chord roots and tags, best match first. A sound that comes in many keys is listed once, in the key asked for, and an instrument's single notes are listed as one. For a key, answers what fits it, in this order: that key and notes in its scale, its relative, and sounds with no known pitch, such as drums and speech.
- **Suggest layers** (`media.mcp_suggest_layers.get`): Sounds for each layer of a dance track (kick, clap, hats, bass, chords, melody, percussion, FX, vocals), chosen to fit together: same key, same chords, same style. The drums layer has whole drum loops, to use in place of a separate kick, clap and hats: grooves, and tops, which have no kick. For a new song, give a key and style. For a song or samples already chosen, it follows their key and chords and fills in the layers they lack.
