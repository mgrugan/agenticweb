# Dengdeng Chinese Dictionary

Free Chinese–English dictionary: pinyin, meanings, HSK 3.0 bands, examples, audio and widget code.

Hosted MCP server `https://dengdeng.app/dictionary/mcp`, listed in the official MCP registry as `app.dengdeng/dictionary`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Chinese dictionary** (`developer.dictionary_search_dictionary.search`): Search the Dengdeng Chinese–English dictionary by pinyin (with or without tone marks, for example “xuexi” or “xué xí”), by English meaning (for example “library”), or by Chinese characters. Returns up to 10 matching words with pinyin, a short meaning, the HSK level and the URL of each word page, plus the URL of the full results. Use look_up_word afterwards for the full entry of one result.
- **HSK word list** (`developer.dictionary_hsk_word_list.get`): One page (100 words) of an HSK vocabulary list of the 2025 exam syllabus (the HSK exams from 13 December 2026), ordered by pinyin, with pinyin, a short English meaning and the word page URL for each word. Levels 1–6 are separate lists; 7-9 is the combined advanced level. Returns the number of pages, so ask for later pages with the page argument. To find the level of one word, use look_up_word or search_dictionary instead of scanning the lists.
