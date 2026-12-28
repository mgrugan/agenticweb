# Agent Pulse

Is x402 agent-payment activity normal right now? Hourly pulse for Base, Polygon and Solana.

Hosted MCP server `https://www.agentpulsedata.com/mcp`, listed in the official MCP registry as `com.agentpulsedata/pulse`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agent Pulse: overview and prices (free)** (`tools.pulse_pulse_overview.get`): Free. What Agent Pulse offers: each tool, its price in USDC on Base, how fresh the data is and when it next updates. Call this first.
- **Agent Pulse: coverage and freshness (free)** (`tools.pulse_pulse_coverage.get`): Free. What Agent Pulse data covers: chains, method, known gaps, the latest scored hour, when each feed next updates, and how much history exists.
- **Agent Pulse: track record (free)** (`tools.pulse_pulse_record.get`): Free. Agent Pulse track record: every hour that was not normal (logged when seen, never edited) and daily x402 payment totals with the chains each day covers.
