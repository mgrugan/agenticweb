# Arteon Tools

8 free tools: ~1,200 units, word count, readability, WCAG contrast, 37 color formats. No API key.

Hosted MCP server `https://arteontools.com/mcp`, listed in the official MCP registry as `com.arteontools/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List units** (`developer.mcp_list_units.get`): Without quantity: list the quantities convert_units supports, with the number of units and the extra parameters of each. With quantity: list its units with the id, name and symbol to pass to convert_units, optionally filtered by search (for example "gallon" or "ell"). Call it when convert_units does not recognize a unit.
- **Count words and characters** (`developer.mcp_count_text.get`): Count words, characters with and without spaces, sentences and paragraphs in a text, and estimate silent reading time in minutes. Sentence rules follow the language, so abbreviations such as "Dr." do not end a sentence. Accepts up to 200000 characters.
- **Check readability** (`developer.mcp_check_readability.get`): Score how easy a text is to read: the Flesch reading ease (0 to 100, higher is easier) with the Flesch-Kincaid grade where the language has that formula, the Gunning FOG index (years of schooling needed) with the share of hard words, and the syllable count. Formulas follow the published adaptation for each language; a language without one gets no score and a reason instead of a misleading number. Accepts up to 100000 characters.
- **Search Arteon tools** (`developer.mcp_search_tools.search`): Find free tools on arteontools.com by keywords and get their page URLs. Use it for tasks this server cannot run itself, such as converting HEIC to JPG, resizing images, editing photos or RAW files in the Helios editor, or making a QR code. All these tools run in the browser, need no account and do not upload files.
