# SKILL.md Lint

Lint a SKILL.md for frontmatter, structure, secrets and size. All 6 tools free.

Hosted MCP server `https://mcp.moltlinestudio.com/skillmd-lint`, listed in the official MCP registry as `com.moltlinestudio/skillmd-lint`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Json Validate** (`tools.skillmd_lint_json_validate.get`): Validate JSON text and summarize its structure. FREE. Typical input {"text": "{\"a\": [1, 2]}"} returns {"valid": true, "structure": {"a": ["array[2]", "int"]}}; invalid JSON returns {"valid": false, "error": "<parser message>", "line": N, "column": N} instead. Use when JSON may be malformed or its shape is unknown. Reports structure, not conformance to a schema. Not for testing a pattern (regex_test). Errors: on invalid, missing, or malformed input this tool never raises a protocol error; it returns {"error": "<what is wrong and how to fix it>"} (for example {"error": "text is empty: pass the
