# AI Agent Ready

Audit any website for AI agent readiness, read 500-site benchmarks, and generate fix files.

Hosted MCP server `https://ready.365ui.com/api/mcp`, listed in the official MCP registry as `com.365ui.ready/ai-agent-ready`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_leaderboard** (`tools.ai_agent_ready_get_leaderboard.get`): List ranked public websites with independent AI Friendly (/100) and Modern Web (/100) scores. Supports optional substring, industry category filter, and result limits.
- **get_site_report** (`tools.ai_agent_ready_get_site_report.get`): Fetch the stored AI Friendly evidence log, prioritized fix recommendations, independent Modern Web score, Dynamic Browser AX evaluation, multi-page crawl summary, and histories for one audited website by id or URL.
- **list_checks** (`tools.ai_agent_ready_list_checks.get`): Return the complete versioned check catalog: every verified and emerging check, dimension weight, RFC 2119 level, hard-gate cap rule, spec citation and fix guidance.
- **get_consistency_report** (`tools.ai_agent_ready_get_consistency_report.get`): Fetch the latest stored deterministic cross-page factual consistency baseline snapshot (URLs, extracted values, verbatim quotes, and SHA-256 content hashes).
