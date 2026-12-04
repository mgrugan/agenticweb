# Moose Tracker

Synth, sampler and music tracker for AI assistants: sound effects, UI sounds and songs as audio.

Hosted MCP server `https://mcp.moosetracker.app/mcp`, listed in the official MCP registry as `app.moosetracker/moose-tracker`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Learn Moose Tracker** (`media.moose_tracker_describe.get`): Use this when the user asks for a sound effect, click, notification, jingle, audio, music, song or soundtrack, or mentions Moose Tracker: returns usage notes. No arguments gives a short index (workflow, limits, formats, next steps); topic opens one section: syntax, limits, styles, recipes, presets, mtl, instrument, effects, modulation, drums, loops, formats, sfx, examples, errors, genres, generators, samples, search, not_supported, workflow, volume, mix, sounds, character, photos; q searches presets and the sample library; with topic="syntax", q opens one syntax section (q="arp") or a field. S
- **Analyze lyrics for singing** (`media.moose_tracker_lyrics.get`): Analyzes lyric text for setting to music: each word's syllables, stress and phones (ARPAbet), the rhyme scheme with perfect and near rhymes, scansion against a poetic meter, and where each syllable can start on a tracker rhythm grid for a time signature (stressed syllables on strong beats, a pickup for an unstressed start), with warnings for lines that do not scan. EXPERIMENTAL: the singing voice and lyric setting are early features; word clarity and fit vary from song to song, so render and listen before relying on a result. It writes no melody and no words of its own (fit mode only reshapes 
