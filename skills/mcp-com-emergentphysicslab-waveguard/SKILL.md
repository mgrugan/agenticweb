# WaveGuard

Anomaly detection API powered by physics simulation. Scan any data for outliers.

Hosted MCP server `https://gpartin--waveguard-api-fastapi-app.modal.run/v2/mcp`, listed in the official MCP registry as `com.emergentphysicslab/waveguard`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check API Health** (`developer.waveguard_waveguard_health.get`): Check WaveGuard API health, GPU availability, version, and engine status. No authentication required. Returns status, version, and GPU info.
