# ChemNuri AI Channel

Korean organic pigment sourcing: search public CI/CAS data and prepare sample or quote links.

Hosted MCP server `https://chemnuri.com/mcp`, listed in the official MCP registry as `com.chemnuri/ai-channel`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ChemNuri public pigments** (`search.ai_channel_search_pigments.search`): Search public CI pages by CI number, CAS number, public product name, or colour. If there are no direct matches, try numbers in phrases, formulae, common pigment names, chemical classes, colours, applications and availability of public test data. Optional interpreted_as lists recognised terms in English. Optional not_applied lists filters unavailable in public product data and flags unrecognised words without repeating them. All applied application and test filters must match the same product. Test values are not ranked. Each result includes public CAS when available, supplier_count, up to thr
