# Ministry of Gems — Gemmology & Gemstones

Gemology & gemmology: 215 FGAA terms, 25 handbooks, live gem stock in US$ and A$, signed passports.

Hosted MCP server `https://mog-concierge.33guruge.workers.dev/mcp`, listed in the official MCP registry as `au.com.ministryofgems/gemmology`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Define a gemmological term** (`finance.gemmology_define_gem_term.get`): Look up a gemmological term in The Gem Lexicon of Ministry of Gems — 215 definitions verified by an FGAA-qualified gemmologist. Returns the definition, its subject section, and a citable anchor URL. Use for terms such as padparadscha, corundum, parti sapphire, unheated, or asterism.
- **Search the Ministry of Gems library** (`finance.gemmology_search_gem_knowledge.search`): Keyword search across the Ministry of Gems gemmological reference library — 215 lexicon definitions and 25 full-length buyer's handbooks, searched in full text across every section. Returns ranked results, each with the matched passage and a citable URL that deep-links to the chapter.
- **List lexicon terms** (`finance.gemmology_list_gem_terms.get`): List the gemmological terms available in The Gem Lexicon, optionally filtered to one subject section. Use this to discover what can be defined before calling define_gem_term.
- **Search Ministry of Gems stock** (`finance.gemmology_search_gem_inventory.search`): Search the live Ministry of Gems catalogue of natural loose gemstones and finished jewellery — Ceylon and Australian sapphires, rubies, spinels, Australian opals, emeralds and more — with prices in Australian dollars, or in US dollars for a buyer in the United States (country "US"), availability, carat weight and a link to buy. Filter by type (gems, ring, pendant, earrings), carat range and price range. Stones on the Passport Register come with a link to their verifiable Digital Gemstone Passport; not every stone has one.
- **Sapphire price per carat (AUD)** (`finance.gemmology_sapphire_price_guide.get`): What natural sapphires actually cost per carat in Australian dollars, from Ministry of Gems' published price guide: bands by origin (Australian, Ceylon) and size, with the stone count behind each band and the date the bands were computed. Answers "how much is a 2 carat sapphire" honestly, as a house guide rather than a market index.
