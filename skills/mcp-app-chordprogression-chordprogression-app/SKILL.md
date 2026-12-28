# chordprogression.app

48 chord progressions by mood to hear, change, transpose and explain, with guitar, piano and MIDI.

Hosted MCP server `https://chordprogression.app/api/mcp`, listed in the official MCP registry as `app.chordprogression/chordprogression-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find chord progressions by mood** (`tools.chordprogression_app_find_progressions.search`): Finds chord progressions for a mood, genre or key among the website's 48, on a map from bright to dark and calm to driving where each one is heard with a tap. Each result has its chords in the key asked for, its numerals and how it sounds.
- **Generate a chord progression** (`tools.chordprogression_app_generate_progression.get`): Makes a new chord progression of 4 or 8 chords in a key and mood, each chord leading to the next. Chords the user likes stay in place while the rest are filled in. The view has a lock on every chord, a button for another one, sound and a MIDI file.
- **Capo chart for guitar** (`tools.chordprogression_app_show_capo_chart.get`): Shows what a guitar capo does: the key each open shape sounds in with the capo on a fret, or the capo positions that play a key with open chords. The view has the whole chart from fret 0 to 9 with sound.
- **Chords in a key and circle of fifths** (`tools.chordprogression_app_show_key_chords.get`): Shows the seven chords of a major or minor key with guitar shapes or piano keys and sound, its scale, sharps or flats, relative key and ready progressions in it. Also the circle of fifths around that key, and the chart of all 24 keys.
- **Which chord is this?** (`tools.chordprogression_app_identify_chord.get`): Names the chord made by some notes or by a shape on the guitar neck, with its notes, formula, inversion and other names. The view has piano keys and a fretboard to tap, with sound.
