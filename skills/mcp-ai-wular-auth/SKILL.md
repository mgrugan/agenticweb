# Wular Auth

Read the docs and test mode, and manage workspaces, members, apps and agents.

Hosted MCP server `https://auth.wular.ai/mcp`, listed in the official MCP registry as `ai.wular/auth`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_test_mode** (`developer.auth_get_test_mode.get`): What an app needs to build against the Wular Auth test issuer: the issuer, the test people, the sign_in_methods parameter, and the fixed code and password. The `test-mode` doc explains the rest.
