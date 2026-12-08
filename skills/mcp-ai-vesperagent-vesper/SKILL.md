# VESPER Agent

Estimates automation time savings, drafts automation specs, and checks Japanese ad copy. Read-only.

Hosted MCP server `https://mcp.vesperagent.ai/mcp`, listed in the official MCP registry as `ai.vesperagent/vesper`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **日本向け広告文の表現チェック** (`tools.vesper_check_japanese_ad_copy.get`): Mechanically flag potentially misleading Japanese advertising claims with severity, quoted context, and alternative wording. This is not a legal determination. 日本向け広告・LPの表現を機械的に点検します。
