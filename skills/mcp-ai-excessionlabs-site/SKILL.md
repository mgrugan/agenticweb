# Excession Labs: CVE intelligence and security research

Search CVEs, source software/version evidence, KEV, EPSS and public security research.

Hosted MCP server `https://excessionlabs.ai/mcp`, listed in the official MCP registry as `ai.excessionlabs/site`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search excessionlabs.ai** (`search.site_search_site.search`): Search the public pages and research notes on excessionlabs.ai. Returns titles, URLs and one-line summaries.
- **How to contact Excession Labs** (`search.site_how_to_contact.get`): Return the ways a person can contact Excession Labs: the request form, email, and the request_security_test tool for agents.
- **Search CVEs and software versions** (`search.site_cve_search.search`): Search the hosted Excession Labs CVE database. Choose recent modification, new publication, or known-exploitation priority. Software/version filters match source assertions; they do not evaluate whether an installation is affected.
- **Check CVE collection health** (`search.site_cve_status.get`): Read corpus counts, source coverage, collection errors, freshness and saved update checkpoints. A successful bounded query does not imply complete upstream coverage.
- **List vulnerability data sources** (`search.site_cve_sources.get`): Read the hosted source catalog, attribution, update methods and coverage limits.
- **Read new and changed CVE records** (`search.site_cve_changes.get`): Read hosted changes after a saved sequence cursor. Process the page before resuming with next_after. This is a read-only feed; it does not create a notification subscription.
