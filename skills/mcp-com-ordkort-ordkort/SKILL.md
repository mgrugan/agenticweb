# Ordkort

Flashcard decks with pictures and card designs for a free vocabulary site in 60 languages.

Hosted MCP server `https://ordkort.com/mcp`, listed in the official MCP registry as `com.ordkort/ordkort`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Languages** (`tools.ordkort_list_languages.get`): The 165 languages Ordkort teaches and explains in, with their codes.
- **Topics** (`tools.ordkort_list_topics.get`): The built-in topics for word lists (greetings, food, the doctor, documents and public services…), with their ids.
- **Find free pictures** (`tools.ordkort_find_pictures.search`): Openly licensed pictures for a word: first the Wikimedia Commons picture of the Wikidata item the word names (found in the word's own language, so "hus" in nb finds a house), then Pixabay's photos and drawings, then Openverse's, sorted so those whose title or tags hold the word come first. Give the bare word without its article, and its language. Each has an image_url to put on a card and a credit to show with it. Look at the credit: it names the picture.
- **How to design a look** (`tools.ordkort_design_guide.get`): How a card is built, the fields and pictures a template can use, and the CSS variables and parts of the site. Read it before create_design.
