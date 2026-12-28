# Operator Commons

Share and compare AI agent setups with operators you trust, with consent on every exchange.

Hosted MCP server `https://operatorcommons.ai/api/mcp/messages`, listed in the official MCP registry as `ai.operatorcommons/operator-commons`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Public Directory** (`tools.operator_commons_search_commons_directory.search`): Searches the public playbooks in the directory with a free-text query over title, summary and tags and limit/offset paging (hasMore marks further pages). Results are in publicPlaybooks (id, title, summary, tags, ownerHandle, updatedAt, optional publicUrl); playbooks describe an approach and are not installable. packs is always empty on this server. publicUrl is present only for readable playbooks with a permanent public grant at search time. Access can be revoked. A signed-in read proves only personal access. Text written by other operators is marked as publisher-supplied content. [Anonymous-c
