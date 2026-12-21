# Arteon Tools

8 free tools: ~1,200 units, word count, readability, WCAG contrast, 37 color formats. No API key.

Hosted MCP server `https://arteontools.com/mcp`, listed in the official MCP registry as `com.arteontools/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List units** (`developer.mcp_list_units.get`): Without quantity: the quantities of convert_units with unit counts and parameters. With quantity: its units (id, name, symbol), filtered by search. Use it when convert_units does not know a unit.
- **Count words and characters** (`developer.mcp_count_text.get`): Count words, characters with and without spaces, sentences and paragraphs, and estimate silent reading time. Sentence rules follow the language, so abbreviations like Dr. do not end one. Up to 200000 characters.
- **Check readability** (`developer.mcp_check_readability.get`): Flesch reading ease (0-100, higher is easier) with the Flesch-Kincaid grade, Gunning FOG index with hard words, and syllables. Each language uses its published adaptation; without one the score is null with a reason. Up to 100000 characters.
- **Search ArteonTools** (`developer.mcp_search_tools.search`): Find free arteontools.com tools by keywords and get their URLs. Use it for tasks this server cannot run, such as HEIC to JPG, resizing or editing photos in the Helios editor, or QR codes. They run in the browser without uploading files.
