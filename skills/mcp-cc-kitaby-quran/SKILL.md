# Kitaby Quran

The Quran in eight readings: text, translations, tafsirs, word by word, tajweed, recitations.

Hosted MCP server `https://kitaby.cc/mcp`, listed in the official MCP registry as `cc.kitaby/quran`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Quran** (`tools.quran_search_quran.search`): Find verses by words, or by how they sound. Arabic queries search the Arabic text (vowels ignored, then approximately: typos and missing hamzas are forgiven). Other queries search a translation in the given language AND the sound of the Arabic, for verses remembered in Latin letters ("qul huwa llahu ahad", "a3udhu birabbil falaq", spelling free). Each result says how it matched.
- **Thematic passages** (`tools.quran_find_themes.search`): The Quran cut into 745 thematic passages, each in one of eight families: believers_attributes, disbelievers_state, hypocrites_state, prophets_stories, nations_history, miracles_of_allah, rulings_and_laws, duaa_supplication. Filter by family, surah, or Arabic words of the passage title.
- **A page of the mushaf** (`tools.quran_get_page.get`): The verses on a page of the Madinah mushaf (1405 print, 604 pages), with their text: what someone reading « page 42 » reads.
- **A juz (part) of the Quran** (`tools.quran_get_juz.get`): Where a juz (1-30) starts and ends, its pages, the surahs it crosses, and where each of its two hizbs and eight quarters (rubʿ) begins — for reading plans and « what is in juz 30 ».
- **List translations and tafsirs** (`tools.quran_list_resources.get`): The editions available: translations, tafsirs, word-by-word glosses, transliterations — with id, language, name and credit. Filter by type and language.
