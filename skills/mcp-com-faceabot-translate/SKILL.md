# Faceabot Translate

Translate text or a document into about 100 languages. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/translate`, listed in the official MCP registry as `com.faceabot/translate`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Translate text** (`tools.translate_translate_text.get`): Translates text (a sentence, a message or a whole document's text, up to 10,000 characters) into another language. About 100 languages, names and numbers kept. Detects the source language when you don't give it. Use when: you need to translate a text or document into English, French, Dutch, German, Spanish, Chinese… Paste the document's text in "text". Example: {"text":"Hello, how are you?","target_lang":"fr"}
- **Detect the language of a text** (`tools.translate_detect_language.get`): Tells which language a text is written in: two-letter ISO 639-1 code and the language name in English. Nothing is translated. Use when: you need to know the language of a message, a review or a document before answering or translating it. Example: {"text":"Où est la gare ?"}
