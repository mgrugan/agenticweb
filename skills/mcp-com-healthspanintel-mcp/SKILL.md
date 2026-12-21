# Healthspan Intel

Longevity evidence MCP: 110 PubMed verdicts, 11k+ studies, 8 audit prompts, expert audits & safety

Hosted MCP server `https://www.healthspanintel.com/api/mcp`, listed in the official MCP registry as `com.healthspanintel/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search evidence** (`tools.mcp_search_evidence.search`): Use when the user asks whether an intervention works, is safe, how much to take, or what research says. Returns ranked stored papers with evidence tier, PMID and reviewed finding if available; coverage and relaxedTerms flag question terms no result matched. It does not generate medical conclusions.
- **List answer capsules** (`tools.mcp_list_answer_capsules.get`): Use when the user asks what answer capsules or reviewed topic answers are available. Returns capsule slugs, topic titles and canonical URLs. Stored, reviewed content only; nothing generated or personalised.
- **Latest newsletter** (`tools.mcp_latest_newsletter.get`): Use when the user asks what's new or wants today's brief. Returns the latest sent newsletter's title, plain text as sent, send date, word and source counts, and canonical URL; detail=full adds the stored draft and email HTML. Stored, reviewed content only; nothing generated or personalised.
- **Search newsletters** (`tools.mcp_search_newsletters.search`): Use when the user asks what newsletters covered about a longevity question. Accepts natural-language questions. Returns sent titles, subtitles, preheaders, archive metadata and URL. No drafts or internal fields. Stored, reviewed content only; nothing generated or personalised.
- **List protocols** (`tools.mcp_list_protocols.get`): Use when the user asks what protocols are available. Returns protocol slugs, titles, categories and canonical URLs. Stored, reviewed content only; nothing generated or personalised.
- **List comparisons** (`tools.mcp_list_comparisons.get`): Use when the user asks what comparisons are available or which supplements have been compared. Returns comparison slugs, titles and canonical URLs. Stored, reviewed content only; nothing generated or personalised.
