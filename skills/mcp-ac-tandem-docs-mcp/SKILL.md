# ac.tandem/docs-mcp

Remote MCP server for Tandem docs, install guides, SDKs, workflows, and agent setup help.

Hosted MCP server `https://tandem.ac/mcp`, listed in the official MCP registry as `ac.tandem/docs-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a starting docs path** (`developer.docs_mcp_get_start_path.get`): Recommend the best Tandem docs starting path for a desktop user, server admin, or developer.
- **Get a Tandem guide** (`developer.docs_mcp_get_tandem_guide.get`): Return a structured Tandem learning guide for install-engine, python-sdk, typescript-sdk, build-workflows, or headless-deploy.
- **Inspect docs cache status** (`developer.docs_mcp_get_docs_cache_status.get`): Inspect the current docs cache state for index sources and warmed pages.
