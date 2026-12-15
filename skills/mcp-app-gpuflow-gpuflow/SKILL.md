# GPUFlow

Live GPU rental prices per hour (RTX, A-series) and what renting out your GPU on GPUFlow would earn

Hosted MCP server `https://gpuflow.app/mcp`, listed in the official MCP registry as `app.gpuflow/gpuflow`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GPU models on GPUFlow** (`tools.gpuflow_list_gpu_models.get`): Lists the GPU models GPUFlow knows, with VRAM, rated power, the typical GPUFlow price per hour where there is one, what the card rents for per hour on other GPU rental sites, and how the GPUFlow price compares.
