# Alternative Asset Literacy — Advisor

Client-education toolkit for advisors: deep-dive tracks, calculators, free onboarding tools.

Hosted MCP server `https://alternativeassetliteracy.com/mcp`, listed in the official MCP registry as `com.alternativeassetliteracy/aal-advisor-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up Financial Term** (`tools.aal_advisor_mcp_glossary_lookup.search`): Look up a financial term from the 351-term glossary spanning alternative assets, DeFi, ESG, behavioral economics, art, and gender lens investing.
- **Search Financial Glossary** (`tools.aal_advisor_mcp_glossary_search.search`): Full-text search across all 351 financial terms and definitions — alternative assets, DeFi, behavioral economics, art, ESG, and gender lens investing.
- **Browse Glossary by Category** (`tools.aal_advisor_mcp_glossary_browse.get`): Browse all 351 glossary terms by category. Categories: Alternative Assets, Art, DeFi & Crypto, ESG & Climate, Behavioral Economics, Gender Lens Investing. Omit category to browse all terms.
- **Get a Random Investing Fact** (`tools.aal_advisor_mcp_facts_random.get`): Returns a short, sourced statistic about women and finance, behavioral economics, alternative investing, or the art market, with the original source cited. Optional category filter.
- **Get a Meeting Icebreaker Kit** (`tools.aal_advisor_mcp_advisor_meeting_icebreaker.get`): Returns a meeting opener for the first minute of a client call: one sourced statistic, one related glossary term and a suggested opening line. Uses only the fact bank and the glossary.
