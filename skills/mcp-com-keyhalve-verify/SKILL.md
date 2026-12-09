# KeyHalve - verify sealed documents

Free, no-account verification of KeyHalve-sealed documents. Read-only; never receives keys.

Hosted MCP server `https://mcp.keyhalve.com/mcp`, listed in the official MCP registry as `com.keyhalve/verify`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a KeyHalve verdict** (`tools.verify_keyhalve_explain.get`): Plain-language explanation of what a KeyHalve verification verdict means and why it can be trusted (blind rail, three-share custody, commitments, revocation). Optionally focused on one topic.
