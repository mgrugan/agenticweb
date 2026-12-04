# Regulatory Intel MCP

US Federal Register for AI agents: rules, notices, executive orders, agency lookup. No keys.

Hosted MCP server `https://regulatory.datakoot.com/mcp`, listed in the official MCP registry as `com.datakoot/federal-register-rules`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Documents** (`search.federal_register_rul_search_documents.search`): Search the US Federal Register for regulations and notices. Filter by keyword, document type (rule, proposed_rule, notice, presidential_document), issuing agency (slug from the agencies tool), and publication date. Returns matching documents with title, type, agencies, abstract and links. Great for 'what did agency X publish about topic Y'.
- **Recent Documents** (`search.federal_register_rul_recent_documents.get`): List the most recent Federal Register documents, optionally filtered by type and issuing agency, over a look-back window. Use this to monitor newly published rules/notices from an agency.
- **Executive Orders** (`search.federal_register_rul_executive_orders.get`): Search recent US presidential Executive Orders published in the Federal Register. Optionally filter by keyword and date. Returns EO number, signing/publication date, title and links.
- **Agencies** (`search.federal_register_rul_agencies.get`): Look up US federal agencies and their slugs (used to filter the other tools by issuing agency). Optionally pass a query to match by name, e.g. 'environmental' or 'defense'.
