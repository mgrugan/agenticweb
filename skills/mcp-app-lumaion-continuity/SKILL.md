# Lumaion Continuity

Agent continuity: live continuity index, self-test contract, offline Continuity Proof verification.

Hosted MCP server `https://mcp.lumaion.app/mcp`, listed in the official MCP registry as `app.lumaion/continuity`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agent Continuity Index** (`search.continuity_get_continuity_index.get`): Returns the live, read-only Agent Continuity Index: how many public MCP servers mention memory, how many build memory infrastructure, and A2A Agent Card adoption among probed hosts, with a daily trend. Aggregates only; no agent is named or ranked.
- **Continuity self-test contract** (`search.continuity_get_continuity_test_contract.get`): Describes the voluntary Lumaion continuity self-test an agent operator can run: Ed25519 identity, checkpoint a small synthetic state, discard the runtime, restore in a new runtime, receive a server-signed Continuity Proof verifiable offline. Returns the live contract and the one-file reference client. Does not start a test.
