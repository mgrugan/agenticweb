# AI-Safe Careers

AI exposure scores (0-100) for ~1,000 U.S. occupations, and recent AI-attributed layoffs.

Hosted MCP server `https://aisafe.careers/mcp`, listed in the official MCP registry as `careers.aisafe/ai-exposure`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search occupations** (`tools.ai_exposure_search_occupations.search`): Find occupations whose titles match a search, with each one's AI Exposure Score, band and page URL. Use it when a job title is ambiguous, then call get_ai_exposure with the exact occupation.
- **Recent AI-attributed layoffs** (`tools.ai_exposure_recent_ai_attributed_layoffs.get`): Recent layoffs where the company itself cited AI as a reason, from AI-Safe Careers' curated tracker, each with its date, approximate headcount and source. All-cause layoffs (layoffs.fyi, WARN notices) are tracked separately and are never included here, so these are not a count of all job cuts.
