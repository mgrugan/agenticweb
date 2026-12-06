# UniVend: master vendor for AI agents

B2B master vendor in Bulgaria: we buy in our own name from the supplier you choose. One invoice.

Hosted MCP server `https://univend.bg/mcp`, listed in the official MCP registry as `bg.univend/univend`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About UniVend** (`tools.univend_site_info.get`): Who UniVend is (legal entity, contacts, languages, currency), how buying through UniVend works, what it never buys, the current terms version, and the addresses of this Agent Interface. Call this first.
- **List services** (`tools.univend_list_offers.get`): The services UniVend offers to businesses, each with a short summary and how it is priced. Use get_offer for the full description of one.
- **Current terms** (`tools.univend_get_terms.get`): The General Terms in force on univend.bg: version, effective date, address, SHA-256 of the published text, and the points that matter for software agents. Actions through this interface are recorded with this version.
- **Search questions and answers** (`tools.univend_search_faq.search`): Searches the UniVend questions and answers (invoices, VAT, timing, what is not bought). Returns the best matching entries, most relevant first.
