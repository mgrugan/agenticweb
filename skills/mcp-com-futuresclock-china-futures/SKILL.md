# China Futures Clock

China futures trading days, session hours, contract expiries and exchange rule changes.

Hosted MCP server `https://mcp.futuresclock.com/mcp`, listed in the official MCP registry as `com.futuresclock/china-futures`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **trading_day** (`tools.china_futures_trading_day.get`): Exchange-local trading date and civil/incoming night attribution. Mainland China and the 24 MO scopes; SGX is equity/FX/rates, HKEX is cash equities. Outside published coverage is unknown. Official exchange notices take precedence.
- **next_closure** (`tools.china_futures_next_closure.get`): Next published exchange holiday or half-day from the fixed MO static calendar list; weekends alone are not holiday events. No extrapolation beyond coverage. Official exchange notices take precedence.
- **trading_hours** (`tools.china_futures_trading_hours.get`): FC product session templates, explicit day-offset units and special hours under data contract v0.1. Date selects the exchange-local schedule; no real-time market status or prices. Missing prerequisites are unknown. Official exchange notices take precedence.
- **contract_expiry** (`tools.china_futures_contract_expiry.get`): Published FC last-trading/first-notice dates for a product and optional YYYYMM delivery month (default next published month). Never runs an expiry engine; unpublished months are unknown with a product-page link. Official exchange notices take precedence.
- **recent_rule_changes** (`tools.china_futures_recent_rule_changes.get`): CEC published rule changes: margin, price limits, position/opening limits, fees, delivery and listing. Requested window at most 90 days; reports actual available window, never current parameter history. Official Chinese exchange notices take precedence.
- **recent_notices** (`tools.china_futures_recent_notices.get`): CEC published notice records in Chinese or available English summaries; at most 30 days. Falls back to Chinese when English is unavailable, without translation. Published records are not verified current rules. Official Chinese exchange notices take precedence.
