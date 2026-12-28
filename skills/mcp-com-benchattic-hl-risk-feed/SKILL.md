# HL Risk Feed

Derived Hyperliquid risk alerts: whale flow, liq proximity, funding/OI extremes, listings.

Hosted MCP server `https://feeds.benchattic.com/mcp`, listed in the official MCP registry as `com.benchattic/hl-risk-feed`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest alerts** (`tools.hl_risk_feed_latest_alerts.get`): Most recent derived Hyperliquid risk alerts: whale flow, liquidation proximity, funding/OI extremes, and new listings. Optionally filter by alert type or severity. These are derived signals computed from the public Hyperliquid Info API, not raw trade tape.
- **Alert summary** (`tools.hl_risk_feed_alert_summary.get`): Aggregate view of the derived alert feed: total alerts on disk, counts by alert type and by severity, and the timestamp of the most recent alert.
- **Feed status** (`tools.hl_risk_feed_feed_status.get`): Operational status of the HL Risk Feed: data source, whether it is derived-only, alert count, last alert time and age, plus a pipeline dead-man switch (last processing-cycle time, its age, and pipeline_healthy). A healthy pipeline with old alerts means a calm market; appears_current requires both the pipeline alive and the alert stream fresh.
