# Piano Aura

Learn piano in your assistant: chords, songs, practice plans and new tunes on a playable keyboard.

Hosted MCP server `https://pianoaura.app/mcp`, listed in the official MCP registry as `app.pianoaura/piano-aura`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a song to learn** (`tools.piano_aura_find_song.search`): Find a song a child or beginner can learn on piano. Searches Piano Aura's free public-domain songs (Twinkle Twinkle Little Star, Ode to Joy, Bella Ciao, Amazing Grace, Für Elise) and returns the right-hand melody as note names, its level, a playable keyboard and a link to play it free in the browser. For any other song (pop, K-pop, film music) it says the song is not in the free set and suggests what is; never invent its notes.
- **Suggest a starting level** (`tools.piano_aura_level_check.get`): From what a child or beginner can already do on piano, suggest a starting level, the first songs to try and the next steps, with free tools to start on. Fill in what the person described; leave out what you do not know.
- **Make a practice plan** (`tools.piano_aura_practice_plan.get`): A day-by-day piano practice plan for a set number of minutes a day over 1 to 28 days, built around one goal song and free browser tools (warm-up, song at rising speed, free play), ending in a little concert. Good for 'my 8-year-old has 15 minutes a day' or 'a song for grandma's birthday in two weeks'.
- **Make a classroom piano kit** (`tools.piano_aura_classroom_kit.get`): A beginner piano unit for a music teacher: lesson order, a public-domain song set and free browser tools for the class (no accounts), sized to the number of students and lessons.
- **Show a piano** (`tools.piano_aura_show_piano.get`): Show Piano Aura's playable piano right in the chat: the same embeddable piano as on pianoaura.app, with real piano sound, octave controls, note names, the Piano Aura app bar and credit. Use it whenever someone wants a piano to play, wants to see notes on a keyboard (pass them in `notes` to light them), or wants a piano for a web page, app or project: the result also contains the official embed code to give them unchanged.
