# GreenCycle Compound Atlas

Read-only cannabis compound, receptor, anatomy and evidence data, every value sourced.

Hosted MCP server `https://greencyclepedia.com/mcp`, listed in the official MCP registry as `com.greencyclepedia/atlas`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Greencyclepedia** (`data.atlas_search.search`): Use when you do not know the exact name or id, or want to see what Greencyclepedia holds on a topic. Search all of Greencyclepedia by any name: cannabis compounds (THC, CBD, CBG, terpenes, flavonoids), receptors and enzymes (CB1, CB2, TRPV1, 5-HT1A, FAAH), medical conditions with an evidence grade (epilepsy, chronic pain, sleep) and registered clinical trials. Returns results with id, title and url; pass an id to fetch for the full sourced record. Educational reference, not medical advice. Example arguments: {"query":"cannabidiol"}.
- **Search compounds** (`data.atlas_search_compounds.search`): Use when you need a list of cannabis compounds, for example every compound at CB2 or every terpene. Find the compounds mapped onto the human body (curated Greencyclepedia records and database compounds with a measured, sourced value at a target placed in tissue) by name, chemical class, record type or molecular target (for example every compound acting at CB2, TRPV1, 5-HT1A or FAAH, or every terpene). Returns identity, PubChem CID, record type, targets and the Greencyclepedia url. Use get_compound for one full record. Educational reference, not medical advice. Example arguments: {"target":"CB2
- **Compare compounds** (`data.atlas_compare_compounds.get`): Use when asked "THC versus CBD" or a similar comparison. Two to four compounds side by side, target by target, with each action, evidence grade, measured binding values and PubMed identifiers, the targets they share and the Greencyclepedia comparison page when one exists. Educational reference, not medical advice. Not a ranking of which is better for anyone. Example arguments: {"ids":["thc","cbd"]}.
