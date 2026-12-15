# FAIR-EO Hub

Read-only catalogue of AI-ready Earth observation (AI4EO) datasets, models and benchmark results.

Hosted MCP server `https://eodata.bvlabs.ai/mcp`, listed in the official MCP registry as `ai.bvlabs.eodata/fair-eo`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_catalog_stats** (`tools.fair_eo_get_catalog_stats.get`): Return snapshot counts, the five task types, licence distribution and access URLs. Start here to orient yourself; it needs no arguments.
- **search_datasets** (`tools.fair_eo_search_datasets.search`): Search the read-only dataset catalogue by free text and structured filters. Returns compact dataset summaries. Use get_dataset for bands, classes, licences and download URLs.
- **search_models** (`tools.fair_eo_search_models.search`): Search AI methods/models by name, architecture, task support and AiTLAS availability. Returns compact model summaries; use get_model for recent runs.
- **search_experiments** (`tools.fair_eo_search_experiments.search`): Search training runs by dataset, model, task type and metric. Returns run summaries with hyperparameters, executed-on hardware where recorded, and all metrics. Use get_experiment for the full run card.
