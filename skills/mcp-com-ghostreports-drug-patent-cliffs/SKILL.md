# Drug Patent Expiration Tracker by Ghost Reports

US drug patent, exclusivity and Paragraph IV dates from FDA files, with a cliff date per drug

Hosted MCP server `https://cliffs.ghostreports.com/mcp`, listed in the official MCP registry as `com.ghostreports/drug-patent-cliffs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search drugs** (`tools.drug_patent_cliffs_search_drugs.search`): Find US drugs (NDA) and biologics (BLA) by brand name, ingredient, application number or company. Returns ids, application numbers, company and computed cliff date (latest FDA-listed patent or exclusivity expiry).
- **Upcoming patent cliffs** (`tools.drug_patent_cliffs_list_cliffs.get`): Marketed US drugs and biologics whose latest listed patent or exclusivity expires within the next N months (1-120), in date order, paged by limit (default 50, max 200) and offset.
- **What changed in the FDA data** (`tools.drug_patent_cliffs_get_changes.get`): Month-over-month changes (new patents, expiry corrections, Paragraph IV filings, first generics) between the last two data builds. Omit period for the index of updates.
