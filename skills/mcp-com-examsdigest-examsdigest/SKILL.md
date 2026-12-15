# ExamsDigest

Find IT-certification practice packs, read exam facts, and make order links people open to pay.

Hosted MCP server `https://examsdigest.com/api/mcp/`, listed in the official MCP registry as `com.examsdigest/examsdigest`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search practice packs** (`search.examsdigest_search_practice_packs.search`): Find ExamsDigest practice packs by certification name, exam code (e.g. SY0-801, SAA-C03, AZ-900), vendor or job role. Returns each pack's id, status, price and page.
- **List the lifetime plans** (`search.examsdigest_list_plans.get`): The two lifetime plans (every practice pack in the library for one payment), with their prices and order links.
