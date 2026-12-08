# Aidoptio

AI adoption services: EUR prices, estimates, prepared intake links, vendor evaluation plans. EN/NL.

Hosted MCP server `https://aidoptio.com/api/v1/mcp.php`, listed in the official MCP registry as `com.aidoptio/aidoptio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the Aidoptio catalog** (`tools.aidoptio_get_catalog.get`): Returns Aidoptio services (price model and amount in EUR excl. VAT, duration, deliverables), ready-to-deploy products and published articles, with canonical English and Dutch URLs. Filter by section and language; limit caps the items per section (default 50).
- **Search Aidoptio articles** (`tools.aidoptio_search_articles.search`): Keyword search over the published Aidoptio articles (titles, excerpts, keywords and tags, English and Dutch). Returns the best matches with title, excerpt, date, category and EN/NL URLs. Please cite the article URL.
- **Benchmark Readiness Scan** (`tools.aidoptio_benchmark_readiness.get`): Six questions about one process: is it ready for a private evaluation benchmark on your own cases? Returns a 0-100 readiness score, what is already in place, what to prepare, and the fitting first step with its starting price (EUR excl. VAT). Same rule set as the scan on aidoptio.com. A transparent heuristic, not a measurement and not a quote. Deterministic: no model is called and the answers are not stored.
- **EU AI Act and agent risk triage** (`tools.aidoptio_ai_act_triage.get`): Five questions about one AI use or agent. Returns an indicative risk tier under Regulation (EU) 2024/1689 (prohibited, high-risk, transparency, minimal), whether agent risk is high, the deadlines that apply, the controls to put in place and first steps, with the EUR-Lex source and the date the status was last checked. Same rule set as the triage on aidoptio.com. Indicative triage, not legal advice. Deterministic: no model is called and the answers are not stored.
- **Check whether a text came from the Aidoptio assistant** (`tools.aidoptio_verify_ai_text.get`): Checks a text against the fingerprints of answers given by the AI assistant on aidoptio.com (AI Act Article 50(2) marking). Returns match (the whole text), partial (some sentences, with counts and dates), none or inactive. It only knows the Aidoptio assistant: "none" says nothing about other AI systems. The text is hashed in memory and never stored. Limit: 20 checks per hour.
