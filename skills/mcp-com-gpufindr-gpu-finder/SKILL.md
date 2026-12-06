# GPU Finder

Live cloud GPU rental prices from a dozen providers. Search by GPU model, price and score.

Hosted MCP server `https://gpufindr.com/mcp`, listed in the official MCP registry as `com.gpufindr/gpu-finder`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GPU offers** (`shopping.gpu_finder_search_gpus.search`): Search live cloud GPU rental offers from about a dozen providers (Vast.ai, RunPod, Lambda, Akash, Lium and others), refreshed at least every two hours. Use it to find the cheapest or best-value GPU for a workload, or to compare prices for a GPU model across providers. Returns a count of matching offers and a JSON array; each offer has id, name, num_gpus, vram_mb, total_cost_ph (USD per hour for the whole offer), location, source (provider), reliability, CPU, RAM, disk and network details, and score.
