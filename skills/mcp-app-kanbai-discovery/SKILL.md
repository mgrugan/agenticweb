# Kanbai — public project templates and SOPs

Read-only access to Kanbai's public project templates and SOPs. Public, no authentication.

Hosted MCP server `https://kanbai.app/api/mcp/public`, listed in the official MCP registry as `app.kanbai/discovery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List project templates** (`tools.discovery_kanbai_list_templates.get`): List ProjectFrame's public project templates (name, description, task count). Templates are the reusable task graphs new projects are instantiated from — public reference content, not a customer's live project data.
- **List SOPs** (`tools.discovery_kanbai_list_sops.get`): List ProjectFrame's public standard operating procedures (title, category).
