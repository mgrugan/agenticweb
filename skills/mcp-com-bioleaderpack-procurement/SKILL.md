# Bioleader Procurement

Food packaging search, wholesale reference pricing, specifications, certificates and inquiry drafts.

Hosted MCP server `https://www.bioleaderpack.com/mcp/`, listed in the official MCP registry as `com.bioleaderpack/procurement`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **bioleader_search_knowledge** (`search.procurement_bioleader_search_knowledge.search`): Find English source excerpts for a short English or Chinese procurement question about uses, materials, ordering or tests. Cite the URL and scope. Pair with bioleader_search_products and bioleader_get_product for item fit, bioleader_get_reference_price for MOQ and quotes, bioleader_find_certificates for model coverage. General articles never certify a model.
- **bioleader_find_certificates** (`search.procurement_bioleader_find_certificates.search`): Find certificate categories and public documents with their stated scope. Use company scope only to request the whole directory.
