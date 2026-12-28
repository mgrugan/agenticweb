# agent44

Support inbox, store reviews, help center and feedback for mobile apps, from your AI app.

Hosted MCP server `https://mcp.agent44.ai/mcp`, listed in the official MCP registry as `ai.agent44/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search agent44 developer docs** (`shopping.mcp_search_developer_docs.search`): Search agent44's public developer documentation: installing the iOS, Android, Flutter and React Native SDKs and the web messenger, identity verification, push notifications, in-app messages, the REST API and webhooks. Returns matching docs with a short excerpt and a link; read one with get_developer_doc.
- **Get agent44 SDK install steps** (`shopping.mcp_get_sdk_install.get`): How to add agent44 to an app: the package and install line for iOS, Android, Flutter or React Native, or the web messenger's script tag, plus step-by-step instructions for a coding assistant. Uses a placeholder for the app's public SDK key, which is in agent44 under Settings › Apps.
