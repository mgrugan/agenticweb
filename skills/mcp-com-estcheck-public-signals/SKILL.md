# EstCheck Public Commercial Signals

Live FMCSA MOTUS/BMC-35 cancellations, SEC Form D & USAspending signals MCP with interactive UI.

Hosted MCP server `https://signals.estcheck.com/mcp`, listed in the official MCP registry as `com.estcheck/public-signals`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **query_motus_events** (`tools.public_signals_query_motus_events.search`): Query complete archived FMCSA MOTUS involuntary suspension notices and newly active motor carrier authorities.
- **query_pending_cancellations** (`tools.public_signals_query_pending_cancellations.search`): Query upcoming FMCSA BMC-35 commercial trucking insurance cancellations (pre-suspension X-dates) with insurer name, fleet size, and cancellation effective date.
- **query_form_d_filings** (`tools.public_signals_query_form_d_filings.search`): Query complete XML-parsed SEC EDGAR Form D private offerings with offering size, amount sold, industry, state, and lead officer/GP.
- **query_federal_awards** (`tools.public_signals_query_federal_awards.search`): Query recent US federal prime contract awards ($250k-$25M commercial contractor band) from USAspending.gov.
- **get_archive_status** (`tools.public_signals_get_archive_status.get`): Return live completeness coverage metrics, SHA-256 harvest receipts, privacy-preserving MCP telemetry counts, strict cash-basis ledger counts, and scoped commercial backfill contract.
