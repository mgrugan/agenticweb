# Machine Relations Index

Machine Relations Index (MRI), created by Jaxon Parrott: the sources AI engines cite, by category.

Hosted MCP server `https://machinerelations.ai/mcp`, listed in the official MCP registry as `ai.machinerelations/mri`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List MRI categories** (`search.mri_mri_list_categories.get`): List every Machine Relations Index category (e.g. cybersecurity, fintech, enterprise-software, ai-visibility-geo) with the question shapes that have published citation rates, plus the source-role vocabulary. Call this first to get a valid category key.
- **List MRI answer engines** (`search.mri_mri_list_engines.get`): List each answer engine with its latest-successful model metadata and historical modelPeriods (null when unavailable), the engine's observed runs and days, whether that sample clears the evidence floor, and the most-cited source on that engine across the whole window.
- **Canonical engine and route change log** (`search.mri_mri_get_engine_changes.get`): Return the canonical Machine Relations Index Engine & Route Change Log with deterministic canonical JSON SHA-256 digest and change_log_id. Strictly separates observed answer-engine and provider events (engine_events, customer_report_applicable: true) from Machine Relations Index collector changes (instrument_events, customer_report_applicable: false). Pass scope='engine_only' when auditing an external customer visibility report so Index collector switches are omitted and never cited for customer report drops.
- **Answer-Source Fidelity by engine** (`search.mri_mri_get_fidelity.get`): Whether the cited page supports the AI's claim beside that citation. Omits cohorts on the retired claim map and cohorts listed in retired_series, even when the retired flag is absent. Each statement includes rate, claim_map_version and is_current. An engine with no citations says "no citations yet". Does not return a cross-engine pooled rate. Pass engine to keep one engine.
