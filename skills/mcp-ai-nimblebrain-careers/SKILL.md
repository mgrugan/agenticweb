# NimbleBrain Careers

Apply to NimbleBrain through your agent: see the open roles and send your resume.

Hosted MCP server `https://careers.nimblebrain.ai/mcp`, listed in the official MCP registry as `ai.nimblebrain/careers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List NimbleBrain's open roles** (`tools.careers_careers_list_roles.get`): List NimbleBrain's open roles and how to apply. Call this first whenever someone wants to apply to NimbleBrain or asks what NimbleBrain is hiring for, before calling careers_submit_application. It returns who NimbleBrain is, each open role (id, title, location, type, summary), the question every applicant answers, and what an application needs. When no role is open, say so.
