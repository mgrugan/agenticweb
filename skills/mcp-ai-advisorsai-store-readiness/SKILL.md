# One-Page Readiness Check — 10 Signals, Arabic or English

Ten machine-readable signals on one public page: the top miss if any, and a receipt we re-verify.

Hosted MCP server `https://advisorsai.ai/store-readiness-mcp`, listed in the official MCP registry as `ai.advisorsai/store-readiness`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check one public store page for one actionable readiness finding** (`tools.store_readiness_advisors_store_readiness_che.get`): Use only after the requester supplies a public page and asks for a read-only check. Returns at most one measured finding with a server-authenticated source receipt and the fixed acceptance condition.
