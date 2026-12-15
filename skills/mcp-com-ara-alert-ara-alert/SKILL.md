# Ára Alert

Experimental nowcasting, alerts and verification API for Paraguay.

Hosted MCP server `https://www.ara-alert.com/mcp`, listed in the official MCP registry as `com.ara-alert/ara-alert`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current alerts** (`developer.ara_alert_get_alerts.get`): Current alert state for Paraguay in shadow mode. Returns shadow_mode, official authority, disclaimer and the alerts array.
- **Service health** (`developer.ara_alert_get_health.get`): Service health, shadow mode and kill-switch status.
- **Hourly nowcast grid** (`developer.ara_alert_get_nowcast_hourly.get`): Hourly hazard grid (rain, storm, wind, hail proxy, flash flood) over Paraguay and South America. May be unavailable in the static demo deployment.
- **Verification metrics** (`developer.ara_alert_get_verification.get`): Verification targets, shadow metrics and data freshness.
- **Nowcast quality** (`developer.ara_alert_get_nowcast_quality.get`): Multisensor QC state: per-sensor freshness, sensor_mask, quality_flags and data_quality. May be pending in the static demo deployment.
- **Probabilistic nowcast prototype** (`developer.ara_alert_get_probabilistic_nowcast.get`): Uncalibrated 0-60 min motion-perturbation ensemble with p10/p50/p90 and cold-cloud exceedance. It is NOT a calibrated probability and does not issue alerts.
