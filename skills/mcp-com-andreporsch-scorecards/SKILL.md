# André Porsch Self-check Briefs

Create answer briefs from André Porsch’s German and English AI-at-work self-check questions.

Hosted MCP server `https://mcp.andreporsch.com/mcp`, listed in the official MCP registry as `com.andreporsch/scorecards`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List public self-checks** (`tools.scorecards_list_assessments.get`): List André Porsch’s two public AI-at-work self-checks and their question snapshot date.
- **Get the self-check questions** (`tools.scorecards_get_assessment_questions.get`): Get the exact 12 questions and allowed answer choices in one language. Ask the person to choose. This is a dated snapshot, not a live ScoreApp session.
