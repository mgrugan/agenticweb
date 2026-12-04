# DharmikStudio

Hindu devotional audio, katha, aartis, Gita, temple stories and festival guides in Hindi and English

Hosted MCP server `https://studio.dharmikvibes.com/mcp`, listed in the official MCP registry as `com.dharmikvibes/studio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search DharmikStudio** (`tools.studio_search.search`): Search the DharmikStudio catalogue (Hindi, Hinglish or English). Returns ids, titles and page URLs; pass an id to fetch for the full text.
- **Search with filters** (`tools.studio_search_catalogue.search`): Ranked search with optional filters. language: hi, en, gu, ta, bn, te...; type: audio, video, series, course, article, book, reel; category: a slug from list_categories.
- **Categories** (`tools.studio_list_categories.get`): The catalogue's categories and subcategories, with counts and browse pages.
- **New releases** (`tools.studio_new_releases.get`): Works published, or given new episodes, in the last N days (1-30), newest first. section: listen, watch, read or learn (optional).
- **Search manuscripts** (`tools.studio_search_manuscripts.search`): Search DharmikStudio's manuscripts (पाण्डुलिपि) in Hindi, IAST or Hinglish. Returns ids, titles, what is available (scan, transcription, Hindi/English translation) and page URLs, plus link-out cards to partner archives. subject: veda, purana, stotra, ...; script: devanagari, sharada, grantha, ...
