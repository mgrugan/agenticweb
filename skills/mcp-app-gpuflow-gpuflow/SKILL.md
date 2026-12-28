# GPUFlow

Live GPU rental prices per hour (RTX, A-series) and what renting out your GPU on GPUFlow would earn

Hosted MCP server `https://gpuflow.app/mcp`, listed in the official MCP registry as `app.gpuflow/gpuflow`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GPUs to rent right now** (`tools.gpuflow_find_gpu_to_rent.search`): Finds GPUs on GPUFlow that are online and free to rent this minute, cheapest first, with VRAM, price per hour, location and a link to rent each one. Can be narrowed to a model, a minimum of VRAM or a maximum price. A rental gives API access (OpenAI-compatible) to the AI models running on that computer, not a shell or a virtual machine. This only looks: renting happens on gpuflow.app, with an account. When nothing fits it says so and links to where the person can ask to be told.
- **GPU models on GPUFlow** (`tools.gpuflow_list_gpu_models.get`): Lists the GPU models GPUFlow knows, with VRAM, rated power, what GPUFlow listings ask per hour where there are any, the starting price GPUFlow suggests to new listings, what the card rents for per hour on other GPU rental sites, and how GPUFlow listings compare.
