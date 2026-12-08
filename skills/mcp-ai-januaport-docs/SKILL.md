# JanuaPort Docs

Read-only JanuaPort setup guides for your AI assistant: install, set up, connect. No login.

Hosted MCP server `https://docs-mcp.januaport.ai/mcp`, listed in the official MCP registry as `ai.januaport/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **docs_list** (`developer.docs_docs_list.get`): Lists the setup guides this server can show: document key, title and a one-line summary for each. Call this first, then fetch a document with docs_get. To set JanuaPort up, first ask whether it already runs as a container: if not, start with `installation` (on Mac or Windows, tell the user first that Docker Desktop is for trying it out and a Linux server is recommended for operation); if it does, start with `inbetriebnahme`. Documents under `connectoren/` are setup guides for connector templates (what to prepare on the other side, which rights, which values). Every answer names the JanuaPort r
