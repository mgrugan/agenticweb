# gpucompare.com

Compare listed cloud GPU prices across 29 providers and model hosting costs. Read-only, no key.

Hosted MCP server `https://gpucompare.com/mcp`, listed in the official MCP registry as `com.gpucompare/gpucompare`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List GPUs and lowest listed prices** (`tools.gpucompare_list_gpus.get`): List catalog GPU slugs and names with the lowest listed price per GPU-hour when known. Prices exclude spot and flag when the cheapest listing is sold out.
