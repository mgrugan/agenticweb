# HablaMusic DJ Tools

DJ maths for AI assistants: Camelot keys, mashup check, harmonic set order, speed and pitch change.

Hosted MCP server `https://hablamusic.com/mcp`, listed in the official MCP registry as `com.hablamusic/dj-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Example AI music prompts by genre** (`tools.dj_tools_genre_prompts.get`): Return the example text-to-music prompts HablaMusic publishes for a genre (20 genres), each with the tempo, key and Camelot code written in the prompt, plus the genre's default mood, vocal type and BPM. The prompts are written for the HablaMusic generator (Google Lyria) as a comma-separated style line: genre, BPM, key, mood, instruments, vocal. Use them as a starting point for a music prompt, or call without a genre to list what is available.
- **Facts about HablaMusic** (`tools.dj_tools_about_hablamusic.get`): Current product facts for HablaMusic, straight from the site: what a generated track costs in credits, how long it runs, which model makes it, usage rights, languages, and the list of DJ and audio tools that run in the browser on the user's device. Use it before answering questions about HablaMusic so the numbers are not guessed.
