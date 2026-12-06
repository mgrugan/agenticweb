# Nôm Na Việt — Hán Nôm Dictionary

Vietnamese Chữ Nôm & Hán: lookup, search, conversion, and original Đại Nam Quấc âm tự vị entries.

Hosted MCP server `https://api.nomnaviet.com/mcp`, listed in the official MCP registry as `com.nomnaviet/han-nom`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search characters by Vietnamese reading or meaning** (`search.han_nom_search_corpus.search`): Find Hán Nôm characters by their Vietnamese reading (quốc ngữ, e.g. "trăng") or by Vietnamese meaning. Use when you need to discover which characters correspond to a Vietnamese word, then call lookup_character on the result for full detail. Each result reports what actually matched — "matchedOn" is "reading" or "meaning", and "match" carries the exact reading or the definition containing your query, with its source. Do not treat that definition as the character's only sense; call lookup_character for the rest. For a one-syllable query, "corpusCharacters" ranks the characters this site's aligne
- **Convert between Vietnamese and Chữ Nôm** (`search.han_nom_convert_text.get`): Convert whole Vietnamese phrases or sentences to Chữ Nôm (direction "to_nom"), or read a run of Chữ Nôm back as Vietnamese quốc ngữ (direction "to_viet"). Use this instead of calling lookup_character repeatedly — it resolves multi-syllable compounds as units, which per-character lookup cannot do. Handles both old-style and new-style tone placement (hòa / hoà). Returns the converted text, a per-word mapping with codepoints, and an "unmatched" list. For a to_nom word or short phrase, "kieuEditions" says which Nôm spelling each Truyện Kiều edition attests for each syllable (attested or not, not h
