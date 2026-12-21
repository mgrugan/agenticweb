# Best Neoclouds GPU prices

Checked GPU cloud prices per GPU-hour (H100, H200, B200, MI300X…) from 30+ neoclouds. Read-only.

Hosted MCP server `https://bestneoclouds.com/mcp`, listed in the official MCP registry as `com.bestneoclouds/gpu-prices`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GPU Price Index** (`tools.gpu_prices_get_price_index.get`): The bestneoclouds.com GPU Price Index for this week: median, lowest and highest fixed on-demand price per GPU-hour for H100 SXM, H200, B200 and B300 across providers, with the change since the previous week.
- **Recent GPU price changes** (`tools.gpu_prices_get_recent_price_changes.get`): GPU cloud price changes found in the weekly checks: provider, GPU, old and new price per GPU-hour, percent change, effective date and the provider page it was seen on. Optional filters by provider or GPU.
