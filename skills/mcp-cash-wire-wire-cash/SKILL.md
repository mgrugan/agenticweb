# Wire Cash: bank wire fees and transfer costs

US bank wire fees, cutoff times and the cheapest ways to send money to Mexico, India, Philippines.

Hosted MCP server `https://wire.cash/mcp`, listed in the official MCP registry as `cash.wire/wire-cash`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare wire fees across banks** (`finance.wire_cash_compare_bank_wire_fees.get`): Ranks US banks from lowest to highest published fee for one kind of wire (outgoing or incoming, domestic or international, in dollars or foreign currency), for personal or business accounts. Pass 2 to 17 banks, or none to rank every bank covered. Banks that do not publish the fee or do not offer the wire are listed last with the reason.
- **Wire cutoff times and Fedwire hours** (`finance.wire_cash_get_wire_cutoff_times.get`): Same-day wire cutoff times as each bank publishes them (latest first, Eastern time used for sorting), the Fedwire Funds Service operating hours, and the 2026 Federal Reserve holidays. Pass a date to learn whether it is a Fedwire business day and, if not, the next one. Pass a bank to get only its cutoffs.
