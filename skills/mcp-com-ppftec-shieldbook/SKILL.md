# Shieldbook – EU Cyber Resilience Act (CRA), SBOM

EU Cyber Resilience Act information: scope check, reporting deadlines, SBOM summary, security.txt

Hosted MCP server `https://shieldbook.ppftec.com/mcp`, listed in the official MCP registry as `com.ppftec/shieldbook`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the CRA scope-check questions** (`tools.shieldbook_cra_scope_questions.get`): Lists all questions and answer options of the CRA (EU Cyber Resilience Act) scope questionnaire at once, without a result, for example so the user can prepare the answers before starting. Returns the questions, their options, the ruleset version and its verification date. To go through the check step by step and get the result: cra_scope_check.
