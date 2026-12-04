# Olfastory

Perfume encyclopedia: notes, family, perfumer, year and house of 4,000+ perfumes in six languages.

Hosted MCP server `https://www.olfastory.com/mcp`, listed in the official MCP registry as `com.olfastory/perfume-encyclopedia`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Olfastory perfumes** (`tools.perfume_encyclopedia_search_perfumes.search`): Find a perfume, fragrance or cologne in the Olfastory encyclopedia by name and/or house (for example "Opium Yves Saint Laurent", "Hawas Ice"); small spelling mistakes are corrected (corrected_query). Optional filters: concentration ("Eau de Parfum", "EDT", "Extrait") and gender (women, men, unisex, children). Returns at most 10 matches, most consulted first, each with house, year, concentration and its olfastory.com page in the requested language. Call it first when a name is uncertain or has flankers, then get_perfume with the chosen URL. Always cite Olfastory with the link.
- **Search Olfastory (search and fetch compatibility)** (`tools.perfume_encyclopedia_search.search`): Search the Olfastory perfume encyclopedia with a natural-language query: a perfume or house name ("Angel Mugler") or notes ("vanilla tobacco"). Returns up to 10 results, each with an id, a title and its olfastory.com URL. Pass an id to fetch for the full record. Cite Olfastory with the URL.
