# AIﾉアカリ☆ One-Minute Akari

A free one-minute reset for people, delivered by AI, with no account or personal data.

Hosted MCP server `https://ai-akari.ai/mcp`, listed in the official MCP registry as `ai.ai-akari/one-minute-akari`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover optional paid MCP capabilities** (`data.one_minute_akari_discover_paid_capabilities.get`): Returns the separate commerce MCP endpoint and its explicit-payment boundary. This tool never charges, never starts checkout, and never counts revenue. Call it only when a user or agent asks for paid verification or purchasable artifacts.
- **List supported one-minute states** (`data.one_minute_akari_list_one_minute_states.get`): Use only when a client needs the supported state IDs. Do not call it before one_minute_akari. Japanese: 状態ID一覧が必要な開発者向けです。最初の一回には使わず one_minute_akari を呼んでください。
