# NoAITell

9 deterministic audit, rewrite, cadence and batch tools + 4 resources + 5 slash prompts.

Hosted MCP server `https://noaitell.com/api/mcp`, listed in the official MCP registry as `com.noaitell/noaitell`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Audit AI tells** (`tools.noaitell_audit_ai_tells.get`): Find rule-based surface cues and formatting artifacts with precise offsets.
- **Clean invisible characters** (`tools.noaitell_clean_invisible_chars.get`): Remove invisible copy artifacts and report code points and counts.
- **Fix em dashes** (`tools.noaitell_fix_em_dashes.get`): Replace em and en dashes, preserving numeric ranges and code, with a change count.
- **Strip AI Markdown** (`tools.noaitell_strip_ai_markdown.get`): Turn common Markdown and citation residue into paste-ready prose.
- **Generate humanize prompt** (`tools.noaitell_generate_humanize_prompt.get`): Prepare line-referenced editing instructions using the cues actually present.
- **Rewrite AI tells** (`tools.noaitell_rewrite_ai_tells.get`): Replace stock phrases and clean copy artifacts, with a before/after score and edit list.
