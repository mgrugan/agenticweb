# Card Processor Guide

Compare published card processors and file a match profile for review.

Hosted MCP server `https://api.cardprocessorguide.com/mcp`, listed in the official MCP registry as `com.cardprocessorguide/match`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List published processors and partner cards** (`tools.match_list_published_options.get`): Guide profiles on Card Processor Guide, plus the advertised partner rate cards with the source page and the date they were checked. Guide profiles are articles. Partner cards are what an introduction can start from. Neither is a quote or an approval.
- **Explain which published cards might fit** (`tools.match_explain_fit.get`): Given the business facts you already have, say which published partner cards are worth a conversation and which are a poor fit. Cite the published fit. Do not invent a rate. A MATCH listing or a high chargeback band is a poor fit for a low-risk card.
- **Show the match profile fields** (`tools.match_application_schema.get`): Fields for submit_match_profile, the enums, and the values you must not collect. The website form at https://cardprocessorguide.com/match/ uses the same record.
