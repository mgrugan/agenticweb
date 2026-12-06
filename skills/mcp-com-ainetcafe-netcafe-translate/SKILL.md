# com.ainetcafe/netcafe-translate

Translation that never breaks structure: .srt timings, i18n key trees, PDF layout.

Hosted MCP server `https://ainetcafe.com/mcp/translate?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-translate`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Translate subtitles, timeline untouched** (`tools.netcafe_translate_translate_srt.get`): Translate an .srt subtitle file into another language while keeping every timestamp and cue number byte-identical. Cues are anchored by index and refilled in code, so the timeline cannot drift — the usual failure mode when you hand a whole .srt to a model.
- **Translate an i18n locale file** (`tools.netcafe_translate_translate_i18n_json.get`): Translate an i18n JSON locale file, keeping the key structure identical and placeholders ({name}, {{count}}, %s, HTML tags) intact. Pass existing_json to translate only the keys that are missing from it — the incremental sync people usually hand-roll a script for.
- **Check grammar and style** (`tools.netcafe_translate_check_grammar.get`): Check text for grammar, spelling and style issues in 30+ languages (self-hosted LanguageTool). Returns each issue with a suggested replacement — apply them to produce corrected text. Example — GET https://ainetcafe.com/t/check_grammar?text=Their+going+to+the+park
