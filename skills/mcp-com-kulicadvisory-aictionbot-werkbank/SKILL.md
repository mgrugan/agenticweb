# AICTIONBOT™ Werkbank

Procurement tools for SMBs: 21 checks, NDA, shared table, Painpoint Atlas, AI contract review.

Hosted MCP server `https://www.kulicadvisory.com/mcp`, listed in the official MCP registry as `com.kulicadvisory/aictionbot-werkbank`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List goods and service categories for the price increase check** (`tools.aictionbot_werkbank_list_categories.get`): Lists the categories the AICTIONBOT™ price increase check covers (Eurostat NACE codes for Germany), with German and English names.
- **Painpoint Atlas: the map of 12 procurement fields and 49 recurring pain points from twenty years of practice** (`tools.aictionbot_werkbank_atlas_overview.get`): Returns the map: 12 fields such as invoice and payment, approvals, demand and intake, contracts, each with the titles of its pain points, 49 in total, built on 458 documented findings. 12 pain points with 99 findings are open and can be read with get_painpoint; the other titles are listed so a situation can be named, their content is part of the full Atlas. Use it to find the field a problem belongs to.
- **Search the KULIC Advisory library: articles, signal reads, practice and proof cases, execution stories, guides and metho** (`tools.aictionbot_werkbank_search_library.search`): Searches everything published on procurement, Source-to-Pay and execution: the 12 insight articles, the signal reads (9 pillar briefings, 6 signals and 15 field signals, each with the symptom, the break underneath and the next move), practice cases, anonymised proof cases, execution stories, the signal guide, role signal paths, the signal letter, industry pages, the ROI methodology, delivery principles, FAQ, offers and the Werkbank. Pages in German, English, French, Spanish, Portuguese and Chinese. Returns up to five hits with title, summary, link and the path for get_article. Keyword search w
