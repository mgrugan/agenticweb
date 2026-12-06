# EuroCompute Index

EU AI infra MCP: 31 GPU clouds, live stock, sovereign LLM APIs (€/1M), CSRD grid carbon & grants.

Hosted MCP server `https://mcp.eurocomputeindex.com/mcp`, listed in the official MCP registry as `com.eurocomputeindex/eurocompute-index`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **rank_eu_gpu_clouds** (`finance.eurocompute_index_rank_eu_gpu_clouds.get`): Rank and filter 31 European GPU cloud and AI infrastructure providers across 9 weighted criteria (capacity, NVIDIA generation, EU sovereignty, footprint, pricing, SLA, certifications, energy, pipeline).
- **get_eu_gpu_pricing** (`finance.eurocompute_index_get_eu_gpu_pricing.get`): Get live European GPU cloud hourly pricing (EUR ex-VAT), setup fees, billing models, and EU market medians for L40S, RTX PRO 6000, H100, H200, or B200.
- **estimate_eu_cluster_tco** (`finance.eurocompute_index_estimate_eu_cluster_tco.get`): Estimate monthly and 12-month EUR cluster TCO (including one-time bare-metal setup fees) across European GPU cloud providers.
- **find_available_eu_gpus** (`finance.eurocompute_index_find_available_eu_gpus.search`): Check real-time European GPU stock & zone availability (in_stock, low_stock, out_of_stock) across Scaleway Paris/Warsaw APIs, OVHcloud Gravelines/Roubaix APIs, and audited self-serve clouds.
- **route_sovereign_inference** (`finance.eurocompute_index_route_sovereign_inference.get`): Compare 8 European Sovereign LLM Inference APIs (Mistral, Scaleway, OVHcloud, IONOS, Nebius, STACKIT, Infomaniak, Berget) by EUR/1M tokens, Zero Data Retention (ZDR), US CLOUD Act immunity, and live measured speed.
- **estimate_csrd_ai_footprint** (`finance.eurocompute_index_estimate_csrd_ai_footprint.get`): Calculate CSRD & EU Energy Efficiency Directive (EED) Scope 2 electricity (kWh), PPA power cost (EUR), and operational CO2eq (kg) for an AI GPU cluster across 14 live European grid zones.
