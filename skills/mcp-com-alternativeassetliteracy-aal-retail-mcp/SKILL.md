# Alternative Asset Literacy — Retail

Alternative-asset education for retail investors: deep-dive tracks, calculators, advisor lookup.

Hosted MCP server `https://alternativeassetliteracy.com/mcp/retail`, listed in the official MCP registry as `com.alternativeassetliteracy/aal-retail-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up a Financial Term** (`search.aal_retail_mcp_glossary_lookup.search`): Looks up a term in the 351-term glossary covering alternative assets, DeFi, ESG, behavioral economics, art and gender-lens investing.
- **Search the Glossary** (`search.aal_retail_mcp_glossary_search.search`): Full-text search across all 351 glossary terms and definitions.
- **Browse the Glossary** (`search.aal_retail_mcp_glossary_browse.get`): Browse all 351 glossary terms by category (Alternative Assets, Art, DeFi & Crypto, ESG & Climate, Behavioral Economics, Gender Lens Investing).
- **List Learning Modules** (`search.aal_retail_mcp_learn_list_modules.get`): Lists all 9 learning modules with a short description and whether each is available in full or as a preview.
- **Get a Random Investing Fact** (`search.aal_retail_mcp_facts_random.get`): A short, sourced statistic about women & finance, behavioral economics, alternative investing, or the art market.
- **Due Diligence / Risk / Tax Frameworks** (`search.aal_retail_mcp_toolkit_frameworks.get`): Returns due-diligence, risk and tax checklists. Full checklists need an active plugin subscription; otherwise only titles and categories are returned, with a link to subscribe.
