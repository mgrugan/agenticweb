# Alternative Asset Literacy — Advisor

Client-education toolkit for advisors: deep-dive tracks, calculators, free onboarding tools.

Hosted MCP server `https://alternativeassetliteracy.com/mcp`, listed in the official MCP registry as `com.alternativeassetliteracy/aal-advisor-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up Financial Term** (`tools.aal_advisor_mcp_glossary_lookup.search`): Look up a financial term from the 351-term glossary spanning alternative assets, DeFi, ESG, behavioral economics, art, and gender lens investing.
- **Search Financial Glossary** (`tools.aal_advisor_mcp_glossary_search.search`): Full-text search across all 351 financial terms and definitions — alternative assets, DeFi, behavioral economics, art, ESG, and gender lens investing.
- **Browse Glossary by Category** (`tools.aal_advisor_mcp_glossary_browse.get`): Browse all 351 glossary terms by category. Categories: Alternative Assets, Art, DeFi & Crypto, ESG & Climate, Behavioral Economics, Gender Lens Investing. Omit category to browse all terms.
- **VC Firm Directory Guide** (`tools.aal_advisor_mcp_vc_firms_guide.get`): Explains what the VC firm directory covers and walks through ready-made research workflows with example calls: checking the manager behind a venture fund, SPV or syndicate offer; checking co-investors named in a pitch deck; mapping who invests in a theme such as climate or gender lens; learning how the venture market is structured; and mapping investors by stage and sector. Each workflow ends in verification questions or further study, not a suggestion to invest. Call it first if unsure how to use vc_firms.search, vc_firms.profile or vc_firms.landscape.
