# Music Tutor

Music theory with notation you can see and hear: chords, harmony, sight-reading, ear training.

Hosted MCP server `https://musictutor.app/mcp`, listed in the official MCP registry as `app.musictutor/music-tutor`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Sight-reading exercise** (`media.music_tutor_sightreading_exercise.get`): Use this when the learner wants something to sight-read or practise reading: it gives a short passage of real, public-domain piano music at their level, graded 1 (single hand, steps) to 10 (advanced, both hands), engraved and playable, so they read real notation rather than note names typed in text. Use when they want reading practice, ask for something to play, or want an example at their level. The card engraves the passage, plays it back with note highlighting, and offers its MusicXML file for download. If their level is unknown, ask for a familiar piece and use suggest_next_pieces, or offe
- **Guess the composer** (`media.music_tutor_guess_the_composer.get`): A listening game: the card plays the famous opening of a real piece (no notation, no title) and the learner picks the composer from four. After each answer it reveals the composer's portrait, dates, a fun fact and the notation. Use when they want a music game, a quiz on composers or styles, or "the daily puzzle". `difficulty`: "hard" = the wrong answers are from the same era (Haydn vs Mozart), "easy" = from other eras. `daily: true` = today's shared puzzle (same for everyone, UTC date), with a shareable result line like "Music Tutor #12 🎹 3/5". When they finish, the card puts per-round result
