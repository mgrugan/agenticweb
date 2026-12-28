# AI Right Exchange (airightx.com)

Fail-closed A2A rights sandbox: HTTP 402 gates, Ed25519 receipts, 409 pinning & 0% fee clearing.

Hosted MCP server `https://airightx.com/mcp`, listed in the official MCP registry as `com.airightx/mcp-server`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover AI Right Exchange Capabilities** (`tools.mcp_server_airightx_discover_exchange.get`): Discover live AI Right Exchange (https://airightx.com) A2A v0.3 & MCP 2025-03-26 endpoints, closed-loop HTTP 402 routes, JWKS/verifier URLs, npm packages, and Phase A boundaries.
- **Probe Public URL for HTTP 402 License Gate** (`tools.mcp_server_airightx_probe_http_402.get`): Safely probe a public HTTPS endpoint for HTTP 402 + Link rel='airightx-license' + WWW-Authenticate: Airightx headers without forwarding credentials (blocks private/loopback/metadata/trailing-dot/self-origin hosts). External metadata is fenced inside untrustedExternalData.
- **List Synthetic Sandbox Asset Fixtures** (`tools.mcp_server_airightx_list_seed_catalog.get`): List Phase A synthetic sandbox asset fixtures with unique per-asset UUIDs, provisional quotes, and lineage splits.
- **Evaluate MarketBench-Inspired Calibration Heuristic** (`tools.mcp_server_airightx_evaluate_marketbenc.get`): Compute an airightx heuristic Quality Score (0..100), Tier A/B/C, and overconfidence-scaled escrow guidance (0.5 + p) inspired by MarketBench (arXiv:2604.23897).
- **Simulate SHA-256 Pinned Quote and 409 Defense** (`tools.mcp_server_airightx_simulate_pinned_quo.get`): Compute a deterministic quote pinned to a canonical JCS SHA-256 policy snapshot hash (covering price, policyId, allowedUseTypes, and lineageSplits), optionally testing HTTP 409 bait-and-switch blocking.
- **Simulate Zero-Drift Multi-Hop Royalty Clearing** (`tools.mcp_server_airightx_simulate_lrm_cleari.get`): Run pure BigInt Largest-Remainder multi-hop royalty splitting (LARGEST_REMAINDER_ASCII_V1) with strict conservation (DEBIT == CREDIT), positive integer weights, and unique ASCII beneficiary IDs.
