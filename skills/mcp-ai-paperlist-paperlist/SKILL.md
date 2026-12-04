# PaperList

Search papers from 36 AI conferences, including NeurIPS, ICLR, ICML, and CVPR.

Hosted MCP server `https://paperlist.ai/mcp`, listed in the official MCP registry as `ai.paperlist/paperlist`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List conferences** (`search.paperlist_list_conferences.get`): List conferences in Paperlist with their slugs, full names, research domains and available years, including ICLR 2027 (under-review submissions on the public ratings board). Pass topics_for {conference, year} to also get that edition's topic slugs with paper counts (use the slugs as the topic filter in search_papers/list_papers; ICLR 2027 areas are prefixed iclr2027-). No account or API key required.
