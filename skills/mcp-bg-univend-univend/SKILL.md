# UniVend Agent Interface

Master vendor for businesses: UniVend buys in its own name from the supplier you choose.

Hosted MCP server `https://univend.bg/mcp`, listed in the official MCP registry as `bg.univend/univend`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About UniVend** (`tools.univend_site_info.get`): Who UniVend is (legal entity, contacts, languages, currency), how buying through UniVend works, what it never buys, prices (commission per channel, an example), payment (prepayment for new clients, the level for regular clients), timing, how access works and which businesses can be clients, the current terms, and the addresses of this Agent Interface. Call this first.
- **List services** (`tools.univend_list_offers.get`): The services UniVend offers to businesses, each with a short summary and how it is priced. Use get_offer for the full description of one.
- **Current terms** (`tools.univend_get_terms.get`): The General Terms in force on univend.bg: version, effective date, address, SHA-256 of the published text, and the points that matter for software agents. Actions through this interface are recorded with this version.
- **Search questions and answers** (`tools.univend_search_faq.search`): Searches the questions and answers of univend.bg (the FAQ pages of the site, in Bulgarian and English): what UniVend is, prices, invoices and VAT, timing, what is not bought, AI agents. Returns the matching entries, most relevant first, or none with a hint when nothing matches. Write the query in Bulgarian or English; without lang the answers follow the language of the query.
