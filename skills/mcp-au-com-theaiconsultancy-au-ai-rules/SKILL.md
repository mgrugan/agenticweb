# The AI Consultancy

Look up Australian AI laws, privacy and call-recording rules, benchmarks, and check ABNs.

Hosted MCP server `https://theaiconsultancy.com.au/api/mcp`, listed in the official MCP registry as `au.com.theaiconsultancy/au-ai-rules`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Australian Privacy Act APP 1.7-1.9 ADM Disclosure Scope** (`tools.au_ai_rules_check_au_app17_adm.get`): Evaluate whether an Australian workflow likely triggers Privacy Act 1988 APP 1.7 to 1.9 automated decision-making privacy policy disclosures (effective 10 December 2026) and return empirical AU baseline benchmarks. Informational engineering check, not legal advice.
- **Lookup Australian Call-Recording Consent Law by State** (`tools.au_ai_rules_lookup_au_call_recording_law.search`): Return federal Telecommunications (Interception and Access) Act 1979 (Cth) and Australian state/territory call-recording consent rules (NSW, VIC, QLD, WA, SA, TAS, ACT, NT, or interstate default) for AI voice agents and phone workflows.
- **Query Australian Empirical AI Benchmarks (14 Studies, 740 Orgs)** (`tools.au_ai_rules_get_au_ai_benchmarks.get`): Return verified empirical metrics from 14 Australian public-website AI governance, privacy, ERP and automation studies covering 740 readable AU organisations (1,034 URLs checked), with optional sector filtering.
- **List Open Australian AI CSV & JSON Datasets** (`tools.au_ai_rules_get_au_open_datasets.get`): Return CSV and JSON download URLs, scope, licence terms and study links for all 19 open Australian datasets. The linked manifest includes row counts and checksums.
- **Map Active Australian AI Laws & Regulatory Duties (Dec 2026)** (`tools.au_ai_rules_check_au_ai_laws.get`): Map applicable Australian legal and governance frameworks as at 17 December 2026 (National AI Plan, Essential AI Practices, Privacy Act ss 6D-6E, APP 1.7-1.9, APP 8, Part IIIC NDB, ACL s 18 / ASIC Act s 12DA, Fair Work consultation, APRA CPS 230, TGA 10 Nov 2026 CDSS Sch 4 Pt 2 item 2.15 and call-recording acts). Operational guide only, not legal advice.
