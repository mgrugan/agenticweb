# Dutch711 – learn Dutch with real videos

Search Dutch video lessons (A2–B2) with transcripts, look up Dutch words with examples, guides.

Hosted MCP server `https://dutch711.com/mcp`, listed in the official MCP registry as `com.dutch711/dutch711`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Dutch video lessons** (`media.dutch711_search_lessons.search`): Find Dutch listening/shadowing lessons on Dutch711 by keyword (Dutch or English word, phrase or title), CEFR level and/or topic. Returns up to `limit` lessons with title, level, topic, number of sentences, duration, access (guest / free account / members), lesson URL and video credit; when a query matches a sentence, the matching Dutch sentence is included. Call with no arguments to browse. Follow up with get_lesson for the full transcript.
- **Most common Dutch words** (`media.dutch711_common_words.get`): The most common Dutch words in real speech, ranked by how often they occur in the subtitles of all Dutch711 video lessons, with article, part of speech, meaning and word-page URL. Use offset to page through the list. Free to cite with credit to Dutch711.
- **List Dutch study guides** (`media.dutch711_list_guides.get`): List the Dutch711 study guides (how to do Dutch shadowing, intensive listening, dictation, de vs het, what CEFR levels A1–B2 mean, the Dutch integration exam / inburgering B1), each with a one-paragraph answer and URL.
- **About Dutch711** (`media.dutch711_site_info.get`): Key facts about Dutch711 (number of lessons, sentences, minutes of video, levels, dictionary size, video licences and sources, last update), sign-up/pricing in one line, the operator, and the main URLs (library, vocabulary, guides, MCP and API endpoints).
