# CBAM Compliance by Comply Standards

EU and UK CBAM: CN codes, official default values, costs. EU supplier requests, declaration drafts.

Hosted MCP server `https://cbam-api.complystandards.com/mcp`, listed in the official MCP registry as `com.complystandards/cbam-compliance`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **UK CBAM registration check** (`tools.cbam_compliance_check_uk_registration.get`): Whether the GBP 50,000 UK CBAM registration threshold is met (backward and forward tests).
- **CBAM certificate price** (`tools.cbam_compliance_get_certificate_price.get`): The published CBAM certificate price with its source.
- **Find the CN code** (`tools.cbam_compliance_search_cn_codes.search`): Search the official CBAM CN catalogue by words or code prefix (codes with an official default value).
- **Find an accredited verifier** (`tools.cbam_compliance_find_verifier_route.search`): Where a plant finds an accredited CBAM verifier: the official accreditation bodies for its country (dated).
- **Search the Help** (`tools.cbam_compliance_search_help.search`): Help passages (the app's own guidance) for a question, with links.
