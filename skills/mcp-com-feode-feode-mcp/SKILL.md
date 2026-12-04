# com.feode/feode-mcp

Products, certificates, operating record, drill-string reference and enquiries of FEODE.

Hosted MCP server `https://www.feode.com/mcp`, listed in the official MCP registry as `com.feode/feode-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company profile** (`tools.feode_mcp_get_company_profile.get`): Returns the profile of Shenzhen Far East Oil Drilling Engineering Ltd. (FEODE): legal name, year of establishment, summary of activities, headquarters, production base, contact details and the seven lines of business. Use it to identify the Company or to obtain its contact details.
- **Lines of business** (`tools.feode_mcp_list_products.get`): Lists the seven lines of business with identifier, name, summary, key figure and page address. Use it first to obtain the identifiers accepted by get_product_specs, get_track_record and get_enquiry_guide.
- **Certificates and licences** (`tools.feode_mcp_get_certifications.get`): Lists the qualifications of the Company by group: API Spec Q1 registration and API Monogram licences, classification of the subsea wellhead system by Bureau Veritas and China Classification Society, management system certificates, awards and recognition. Each entry names the certificate and its subject; the scope of each licence is as stated on the certificate.
- **Search the lines of business** (`tools.feode_mcp_search_capabilities.search`): Keyword search across the seven lines of business (names, summaries, descriptions and key figures), for example "subsea wellhead 15,000 psi", "single-trip abandonment" or "continuous circulation". Returns the matching lines, most relevant first. For the full text of all pages, use search.
- **Operating record** (`tools.feode_mcp_get_track_record.get`): Returns selected operations published on the website, for all lines of business or for one (subsea-wellhead, drill-pipe, ccs, completion, fishing, well-abandonment, supervision): year, title, description, key figure and page address. Figures refer to the operation and year stated in each entry.
- **Brochures and catalogues** (`tools.feode_mcp_list_documents.get`): Lists the brochures and catalogues available for download (PDF), with title, file size, address and the line of business they belong to.
