# PRUVIQ strategy verdicts (read-only)

Read-only crypto strategy backtest & verification verdicts. No trading tools; every result is cited.

Hosted MCP server `https://pruviq.com/mcp`, listed in the official MCP registry as `com.pruviq/verdicts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List strategies with research status** (`finance.verdicts_list_strategies.get`): List every strategy PRUVIQ publishes, with its research status (verified / conditional / testing / live / shelved / killed), the simulator preset verdict, headline metrics as the strategy page shows them (original backtest, not re-measured — see each row's headline_scope), and the URL of the full record. Optional filter by status. Read-only.
- **Get the daily strategy ranking** (`finance.verdicts_get_daily_rankings.get`): Get PRUVIQ's published daily ranking snapshot: the headline (headline_slots: up to 3 configurations labelled verified, in ranking order with their full-ranking rank; empty slots say no verified setting), the best (top3 = PF-ordered research record across all statuses, not the headline) and worst configurations by backtest over the published window, each with its research status, sample size and low-sample flag, plus the headline note about whether any verified configuration is ranked. A rank is not a verification. Read-only.
- **Explain the methodology and how to re-verify** (`finance.verdicts_get_methodology.get`): Explain how PRUVIQ measures and labels strategies (ranking criteria, research status definitions, verification criteria version, research-ledger arbiter and cost) and give the exact steps and public tools to re-verify a claim yourself. Read-only.
- **Get forward-test pre-registration and timestamp proofs** (`finance.verdicts_get_forward_verification_rec.get`): Get the forward (out-of-sample, real-time) verification program records: pre-registration files with sha256, OpenTimestamps proof state (bitcoin block heights), program status and verdict dates. Read-only.
