# DJZS Trust MCP

Deterministic pre-execution audit for trading agents. PASS/WAIT/FAIL, reproducible verdict_hash.

Hosted MCP server `https://mcp.djzs.ai/mcp`, listed in the official MCP registry as `ai.djzs/trust-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Query DJZS ProofOfLogic Certificates** (`tools.trust_mcp_query_pol_certificates.search`): Query immutable ProofOfLogic certificates stored on Irys Datachain by DJZS Protocol, newest first. Only certificates signed by a DJZS key are listed: tags alone prove nothing about who wrote an item, the signature does. USE THIS TOOL when you need to verify audit history for an agent or project before delegating work, check FAIL verdicts, or retrieve certificates by Irys tx ID. DO NOT use for on-chain trust scores — use query_agent_trust for those.
