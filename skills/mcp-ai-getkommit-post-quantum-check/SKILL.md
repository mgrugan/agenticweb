# Kommit AI Post-Quantum TLS Checker

Check public HTTPS for post-quantum key exchange, older TLS, and certificate chain issues.

Hosted MCP server `https://postquantum.getkommit.ai/mcp`, listed in the official MCP registry as `ai.getkommit/post-quantum-check`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read the scoring methodology** (`tools.post_quantum_check_get_scoring_methodology.get`): Use this to interpret a grade or explain how a TLS finding affects it. Returns the traffic and certificate scoring rules, letter-grade thresholds, and limits of the check.
- **Read API and MCP developer docs** (`tools.post_quantum_check_get_developer_docs.get`): Use this when integrating the TLS checker into a client. Returns the REST and MCP setup instructions, report retention period, rate limits, and versioning policy.
