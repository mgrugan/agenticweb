# Bandmixr

AI mixing and mastering in the chat: check a song, mix your stems, change the mix in plain words.

Hosted MCP server `https://bandmixr.com/mcp`, listed in the official MCP registry as `com.bandmixr/bandmixr`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Master a song** (`tools.bandmixr_master_song.get`): Opens the Bandmixr studio in the chat to master or enhance a finished song (a stereo mix). The song is checked in the browser for loudness, peaks, stereo image and tonal balance, and a 30-second mastered preview plays next to the original. Mastering the full song needs a Bandmixr account.
- **Check a mix** (`tools.bandmixr_check_mix.get`): Opens the Bandmixr Mix Analyzer in the chat. It checks a mix or master in the browser (the file is not uploaded): loudness (LUFS), true peak, clipping, stereo image and tonal balance, with a verdict for each and a 30-second mastered preview.
- **Get studio session** (`tools.bandmixr_get_analyzer_session.get`): Returns a 30-minute ticket and the address of the Bandmixr preview service, which the studio in the chat uses for the 30-second mastered preview. The studio calls this tool on its own; the assistant does not need to call it directly.
