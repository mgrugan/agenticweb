# Global Quran

Quran text, 95 translations, tafsir and audio recitation links from globalquran.com. Read-only.

Hosted MCP server `https://mcp.globalquran.com`, listed in the official MCP registry as `com.globalquran/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List editions and translations** (`tools.mcp_list_editions.get`): List the Quran text editions you can request: Arabic text, translations in many languages, tafsir and transliteration. Filter by language code (for example en, ur, fr) and/or type (translation, tafsir, quran, transliteration). Returns the ids to pass to the verse tools.
- **List reciters** (`tools.mcp_list_reciters.get`): List reciters with audio recitations (recitation per ayah or per surah, mp3/ogg). Filter by language code, or by a name fragment.
- **List surahs** (`tools.mcp_list_surahs.get`): List the 114 surahs with Arabic and English names, number of ayahs, juz, and Meccan/Medinan revelation type.
