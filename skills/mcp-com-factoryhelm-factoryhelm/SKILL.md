# FactoryHelm

Guides on AI governance, OT security, EU AI Act and ISO 42001 for manufacturers.

Hosted MCP server `https://factoryhelm.com/mcp`, listed in the official MCP registry as `com.factoryhelm/factoryhelm`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search FactoryHelm** (`tools.factoryhelm_search_site.search`): Search FactoryHelm guides, free self-assessments, templates and premium kits on AI governance, OT/IT security (IEC 62443, NIS2, NIST CSF 2.0), the EU AI Act, ISO/IEC 42001 and industrial data foundations for mid-market manufacturers. Returns the best-matching pages with URL, summary and a snippet.
- **List FactoryHelm pages** (`tools.factoryhelm_list_pages.get`): List every public FactoryHelm page (path, title and summary), optionally only those under a section such as /ai-governance/, /frameworks/, /ot-security/, /data-foundations/, /assessments/, /toolkits/ or /kits/.
