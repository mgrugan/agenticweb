# The Deploy Log

AI deployments and releases by word, company, lane or week, each row sourced. Free, no key.

Hosted MCP server `https://deployedbyai.com/log/mcp`, listed in the official MCP registry as `com.deployedbyai/the-deploy-log`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent AI deployments** (`tools.the_deploy_log_recent_deployments.get`): The newest rows to enter The Deploy Log, newest first. Optionally one lane or one company. A release first read more than 3 days after its publisher's date is left out unless you name its company. Each row names what shipped, when, and the publisher's own source URL.
- **Search AI deployments** (`tools.the_deploy_log_search_deployments.search`): Rows of The Deploy Log whose company, subject or what shipped contains the words given, newest first. Each row carries the publisher's own source URL.
