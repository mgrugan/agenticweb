# Construction AI Software Preconstruction MCP

Model custom home builder estimating time saved, bid-leveling gaps, and private server sizing.

Hosted MCP server `https://constructionaisoftware.com/api/mcp`, listed in the official MCP registry as `com.constructionaisoftware/precon`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Model preconstruction hours and scope gaps** (`tools.precon_model_precon_roi.get`): Estimate the yearly estimating hours reclaimed, quote scope gaps flagged, rework exposure and starting private server size for a residential builder. Returns every assumption used.
- **Size a private builder server** (`tools.precon_size_private_builder_hub.get`): Suggest a single-tenant server size (processor, memory, storage, isolation) from builds a year, quotes per build, people and years of archive.
