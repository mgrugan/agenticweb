# GribStream Weather MCP

Find weather datasets, compare archived forecast runs and query NOAA and ECMWF models with OAuth.

Hosted MCP server `https://gribstream.com/mcp`, listed in the official MCP registry as `com.gribstream/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get expression reference** (`travel.mcp_gribstream_get_expression_re.get`): NO AUTH / PUBLIC / READ-ONLY. Get expression syntax, alias rules, examples, and supported func.* math functions for derived weather signals.
- **List GribStream datasets** (`travel.mcp_gribstream_list_datasets.get`): NO AUTH / PUBLIC / READ-ONLY. Find candidate datasets for a region and weather variable. Filter by provider, region, forecast_time, shared_parameter and is_ensemble; sort_by=resolution ranks nominal resolution in km. With shared_parameter, each result includes a validated request fragment and exact/approximate match. Use it directly in one gribstream_query_timeseries call. Coverage envelopes and forecast horizons are catalog hints, not live availability guarantees. No weather values are fetched.
- **List shared weather parameters** (`travel.mcp_gribstream_list_shared_param.get`): NO AUTH / PUBLIC / READ-ONLY. Lists normalized shared parameter presets that can map one logical signal across datasets. Use this only when the shared parameter code is uncertain; when a common code such as temperature_2m is already clear, call gribstream_resolve_shared_parameter directly.
