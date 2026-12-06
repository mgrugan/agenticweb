# Nodpick AI readiness

Free AI-readiness audit: can ChatGPT, Claude and Perplexity read and cite a site? Fix snippets.

Hosted MCP server `https://nodpick.com/mcp`, listed in the official MCP registry as `com.nodpick/ai-readiness`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a copy-paste fix** (`tools.ai_readiness_get_fix_snippet.get`): Returns deterministic, copy-paste code for one audit check on one stack. No network access. check is one of: crawler_access, training_crawlers, raw_html_content, indexability, metadata, structured_data, freshness, agent_extras; framework is one of: nextjs, astro, wordpress, static, spa, nginx, apache, other. Use it after audit_ai_readiness with the check id and framework from a fix entry (fix.snippetId and fix.framework).
