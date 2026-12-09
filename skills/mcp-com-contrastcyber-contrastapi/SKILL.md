# ContrastAPI

Monitor CVEs, packages, domains and IPs. CVE/EPSS/KEV, SBOM, DNS/TLS, IP lookups. No key, x402.

Hosted MCP server `https://api.contrastcyber.com/mcp/`, listed in the official MCP registry as `com.contrastcyber/contrastapi`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health and Data Freshness** (`tools.contrastapi_health.get`): Database freshness: CVE/KEV/CWE counts and latest entries, and the sync state of each upstream feed. last_synced is when a feed's state was last written; read it with last_status. Costs no credits.
- **CVE Search** (`tools.contrastapi_cve_search.search`): Search CVEs by severity, CWE, CVSS, EPSS, CISA KEV, ransomware use, Nuclei template, vendor, product and publish date, one page at a time. Call the cve_lookup tool for a full record, and the cpe_search tool to find the names. Which of the found CVEs to fix first? Call cve_triage_bulk (1 credit each, up to 50). A vendor's CVEs ranked by risk? Call cve_triage. Will a CVE that meets the search be added or change? Watch it: call watchlist_edit with endpoint cve_search (Pro key).
- **Leading CVEs by EPSS** (`tools.contrastapi_cve_leading.get`): List the CVEs most likely to be exploited, by EPSS score (the probability of exploitation in the next 30 days), with a verdict on the top score. To rank by composite risk score, call the cve_triage tool. Which scores are rising now? Call epss_risers. Is there public exploit code for one? Call cve_exploit.
- **CVE Triage** (`tools.contrastapi_cve_triage.get`): Rank the CVEs of a vendor or product by composite risk score, at or above the optional min_risk_score argument, as lean rows (cve_id, risk_score, label). Call the cve_lookup tool for detail, and the cpe_search tool to find the names. Why does a CVE score this high? Call cve_risk_score. Is the product's version still supported? Call product_exposure.
- **EPSS Risers** (`tools.contrastapi_epss_risers.get`): List the CVEs whose EPSS score rose most over the last 7 or 30 days, with the old and the new score. Filter by vendor, product, KEV state or a minimum score. Call the cve_lookup tool for the details of a CVE. Is there public exploit code? Call cve_exploit. Which score highest now? Call cve_leading.
- **CPE Search** (`tools.contrastapi_cpe_search.search`): Find the CPE vendor and product names that hold a text, ranked by vulnerable CVE count. Pass a name with no % as it is to the vendor and product arguments of the cve_search, cve_triage, cve_leading, product_exposure and epss_risers tools. A package from npm, PyPI or another registry? Call package_check.
