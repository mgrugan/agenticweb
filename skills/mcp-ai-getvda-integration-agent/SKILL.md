# ai.getvda/integration-agent

MCP Drift Observatory: has a public MCP server's declared tools changed? Free check, archive, feeds.

Hosted MCP server `https://drift.getvda.ai/mcp`, listed in the official MCP registry as `ai.getvda/integration-agent`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Observatory coverage** (`tools.integration_agent_drift_status.get`): Coverage of the MCP Drift Observatory: how many public MCP servers we have discovered, how many we can actually observe, and how many are auth-walled. Reports the denominator, not just the flattering numerator.
- **Self-test** (`tools.integration_agent_selftest.get`): Free, no payment required. Runs this agent's real capability on a fixed canned input and returns the genuine result, an honest assertion grade, and the full trust manifest (signed Agent Card, JWKS, governance/licence chain, safety posture) with a proof link for every claim. Intended for registries, graders and auditors: this is behavioural evidence, not a self-description.
