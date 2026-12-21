# Boots & Bassline

Songs, lyrics, previews and listening links for Boots & Bassline, plus a song finder.

Hosted MCP server `https://bootsandbassline.com/mcp`, listed in the official MCP registry as `com.bootsandbassline/catalogue`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the album's songs** (`tools.catalogue_list_songs.get`): All seventeen songs on All of It Was Ours by Boots & Bassline, in order, with a one-line note, the moments each suits, and page, preview and streaming links.
- **Get a song** (`tools.catalogue_get_song.get`): Get a Boots & Bassline song with notes, lyrics, a preview and streaming links. The suggested preview cut includes a link to ask a friend for a B-side. Clients that support MCP Apps show a playable song card.
- **Find a song for a moment** (`tools.catalogue_find_song.search`): Recommend Boots & Bassline songs for a moment or a person. Give either a moment (reunion: Seeing old friends again; family: Watching family grow; love: Looking back together; dance: Going out for one more song; gathering: An evening with friends; missing: Someone who isn’t here; road: A long drive ahead; new: Somewhere new; quiet: A quiet hour; cheer: A friend who needs a night out) or a short description in the listener's words, such as "my daughter's first day at school". Returns up to three songs, best first, with a playable card where supported.
- **Get a song's lyrics** (`tools.catalogue_get_lyrics.get`): The released lyrics of one song from All of It Was Ours. In Between Us is an instrumental.
- **Where to listen** (`tools.catalogue_get_listening_links.get`): Streaming links for the album, or for one song when a slug is given, plus the artist's profiles.
- **About Boots & Bassline** (`tools.catalogue_get_artist.get`): Who Boots & Bassline are, what the music sounds like, the releases, profiles and contact.
