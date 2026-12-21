# Aimosti DNA reference

Sourced reference on what DNA files read, pharmacogenes, medications and conditions.

Hosted MCP server `https://www.aimosti.com/mcp`, listed in the official MCP registry as `com.aimosti/reference`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What a DNA file reads** (`tools.reference_what_a_dna_file_reads.get`): Returns how much of the Aimosti reference panel one consumer DNA file type was measured to read, by group, with the measurement date. Call it without file_type first: that returns the measured file types with their keys, and the accepted formats. An unknown file_type returns a not_found error listing the valid keys. These are measurements of real files, not a reading of the caller's own file.
- **Search guides** (`tools.reference_search_guides.search`): Matches the words of the query against the guides' titles and keys. Returns up to five guides, those matching the most words first, each with its key, title, category and URL, or an empty list when none match. The query must be 2 to 100 characters. Pass a returned key to get_guide for the guide's verdict.
- **How to download raw DNA data** (`tools.reference_how_to_download_raw_data.get`): Returns where one DNA company keeps its raw data download, what arrives and which Aimosti report that file gets, with the company's help page as the source and the date it was read. Covers 23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA, Living DNA, Dante Labs, Nebula and Sequencing.com. Without company, returns the companies and their keys.
