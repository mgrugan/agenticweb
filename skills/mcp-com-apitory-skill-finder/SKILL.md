# Apitory Skill Finder

Search 300 clean, read-only skills by pain, in English or Japanese. Plain Markdown, no scripts.

Hosted MCP server `https://apitory.com/mcp`, listed in the official MCP registry as `com.apitory/skill-finder`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search skills by pain** (`search.skill_finder_search_skills.search`): Search 300 small, clean-by-design Apitory skills by the user's pain or task, and return up to 3 real matches with name, what it can and cannot do, bundle, and URL. Use when the user has a recurring chore, ledger, check, or drafting pain — splitting a bill (割り勘), chasing an unpaid invoice (未入金・催促), SNS posting (投稿ネタ), checking a suspicious email (詐欺メール), deadlines (締切), shop stock (在庫), contracts (契約), or similar — and a ready-made procedure would help. Clean by design: plain Markdown, no scripts, no telemetry, read-only by default. Returns an empty list when nothing matches and never invents s
- **List skill bundles** (`search.skill_finder_list_bundles.get`): List the 20 Apitory skill bundles (genre packs: shop sales, invoicing, contracts, SNS, family, study, and more) with descriptions and skill counts, 300 skills in total. Use when the user wants to browse by area, or to pick a bundle to install instead of a single skill. Cannot install bundles; it only lists them.
